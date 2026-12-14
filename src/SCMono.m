#import "SCMono.h"
#import "SCLog.h"

#import <dlfcn.h>
#import <mach-o/dyld.h>
#import <mach-o/loader.h>
#import <mach-o/nlist.h>
#import <stddef.h>
#import <string.h>
#import <stdlib.h>

SCMonoApi *gMono = NULL;

static NSMutableDictionary<NSString *, id> *SCOverrides(void) {
    static NSMutableDictionary *dict;
    static dispatch_once_t once;
    dispatch_once(&once, ^{
        dict = [NSMutableDictionary dictionary];
        NSArray *paths = @[
            @"/var/mobile/Documents/StardewCheat/offsets.json",
            [NSHomeDirectory() stringByAppendingPathComponent:@"Documents/StardewCheat/offsets.json"],
            [NSTemporaryDirectory() stringByAppendingPathComponent:@"StardewCheat/offsets.json"],
        ];
        for (NSString *p in paths) {
            NSData *data = [NSData dataWithContentsOfFile:p];
            if (!data) continue;
            id obj = [NSJSONSerialization JSONObjectWithData:data options:0 error:NULL];
            if ([obj isKindOfClass:[NSDictionary class]]) {
                [dict addEntriesFromDictionary:obj];
                SCLog(@"offsets.json 已加载: %@ (%lu 项)", p, (unsigned long)[(NSDictionary *)obj count]);
                break;
            }
        }
    });
    return dict;
}

// 主程序/各镜像起始地址，用于 offsets.json 的虚拟地址换算
static uintptr_t SCSlideForIndex(uint32_t idx) {
    return (uintptr_t)_dyld_get_image_vmaddr_slide(idx);
}

// 在某个镜像的 LC_SYMTAB 里按名字找符号（含 local 符号）
static void *SCScanSymtab(const struct mach_header_64 *mh, intptr_t slide, const char *want) {
    if (!mh || mh->magic != MH_MAGIC_64) return NULL;
    const uint8_t *base = (const uint8_t *)mh;
    const struct load_command *lc = (const struct load_command *)(base + sizeof(struct mach_header_64));
    for (uint32_t i = 0; i < mh->ncmds; i++) {
        if (lc->cmd == LC_SYMTAB) {
            const struct symtab_command *st = (const struct symtab_command *)lc;
            const struct nlist_64 *syms = (const struct nlist_64 *)(base + st->symoff);
            const char *strs = (const char *)(base + st->strtab);
            for (uint32_t s = 0; s < st->nsyms; s++) {
                uint32_t strx = syms[s].n_un.n_strx;
                if (strx == 0 || strx >= st->strsize) continue;
                if ((syms[s].n_type & N_TYPE) != N_SECT) continue;
                // Mach-O 符号带前导下划线
                if (strs[strx] != '_') continue;
                if (strcmp(strs + strx + 1, want) == 0) {
                    return (void *)((uintptr_t)syms[s].n_value + slide);
                }
            }
            break;
        }
        lc = (const struct load_command *)((const uint8_t *)lc + lc->cmdsize);
    }
    return NULL;
}

void *SCSymbolFind(const char *name) {
    if (!name) return NULL;

    // 1) dlsym：能覆盖「导出但符号表被裁掉」的情况
    void *p = dlsym(RTLD_DEFAULT, name);
    if (p) return p;

    // 2) 扫描所有镜像的符号表（覆盖非导出的 local 符号）
    uint32_t count = _dyld_image_count();
    for (uint32_t i = 0; i < count; i++) {
        const struct mach_header_64 *mh = (const struct mach_header_64 *)_dyld_get_image_header(i);
        if (!mh) continue;
        p = SCScanSymtab(mh, (intptr_t)SCSlideForIndex(i), name);
        if (p) return p;
    }

    // 3) offsets.json 覆盖：值可以是 "0x1000abcd"（主程序虚拟地址）
    NSDictionary *ov = SCOverrides();
    NSString *key = [NSString stringWithUTF8String:name];
    id v = ov[key];
    if ([v isKindOfClass:[NSString class]]) {
        unsigned long long addr = strtoull([(NSString *)v UTF8String], NULL, 0);
        if (addr) {
            uintptr_t slide = 0;
            if (count > 0) slide = SCSlideForIndex(0);
            p = (void *)((uintptr_t)addr + slide);
            SCLog(@"符号 %s 取自 offsets.json -> %p", name, p);
            return p;
        }
    }
    if ([v isKindOfClass:[NSNumber class]]) {
        unsigned long long addr = [(NSNumber *)v unsignedLongLongValue];
        if (addr) {
            uintptr_t slide = count > 0 ? SCSlideForIndex(0) : 0;
            p = (void *)((uintptr_t)addr + slide);
            SCLog(@"符号 %s 取自 offsets.json -> %p", name, p);
            return p;
        }
    }
    return NULL;
}

#pragma mark - 符号表

typedef struct {
    const char *name;
    size_t offset;      // offsetof(SCMonoApi, xxx)
    BOOL required;
} SCSymSpec;

BOOL SCMonoLoad(void) {
    if (gMono) return YES;

    static SCSymSpec specs[] = {
        { "mono_get_root_domain",              offsetof(SCMonoApi, get_root_domain),              YES },
        { "mono_image_loaded",                 offsetof(SCMonoApi, image_loaded),                 YES },
        { "mono_class_from_name",              offsetof(SCMonoApi, class_from_name),              YES },
        { "mono_class_get_parent",             offsetof(SCMonoApi, class_get_parent),             NO  },
        { "mono_object_get_class",             offsetof(SCMonoApi, object_get_class),             NO  },
        { "mono_class_get_field_from_name",    offsetof(SCMonoApi, class_get_field_from_name),    YES },
        { "mono_class_get_property_from_name", offsetof(SCMonoApi, class_get_property_from_name), NO  },
        { "mono_field_get_value",              offsetof(SCMonoApi, field_get_value),              YES },
        { "mono_field_set_value",              offsetof(SCMonoApi, field_set_value),              YES },
        { "mono_property_get_get_method",      offsetof(SCMonoApi, property_get_get_method),      NO  },
        { "mono_property_get_set_method",      offsetof(SCMonoApi, property_get_set_method),      NO  },
        { "mono_method_desc_new",              offsetof(SCMonoApi, method_desc_new),              NO  },
        { "mono_method_desc_search_in_image",  offsetof(SCMonoApi, method_desc_search_in_image),  NO  },
        { "mono_compile_method",               offsetof(SCMonoApi, compile_method),               NO  },
        { "mono_field_get_offset",             offsetof(SCMonoApi, field_get_offset),             NO  },
    };

    SCMonoApi *api = (SCMonoApi *)calloc(1, sizeof(SCMonoApi));
    int found = 0, requiredMissing = 0;
    for (size_t i = 0; i < sizeof(specs) / sizeof(specs[0]); i++) {
        void *sym = SCSymbolFind(specs[i].name);
        *(void **)((uint8_t *)api + specs[i].offset) = sym;
        if (sym) {
            found++;
        } else {
            if (specs[i].required) requiredMissing++;
            SCLog(@"缺少符号: %s%@", specs[i].name, specs[i].required ? @"（必需）" : @"");
        }
    }
    SCLog(@"Mono 符号解析: %d/%lu 命中，必需缺失 %d",
          found, (unsigned long)(sizeof(specs) / sizeof(specs[0])), requiredMissing);

    if (requiredMissing > 0) {
        free(api);
        SCLog(@"结论：此包主程序已剥离符号，按名字调用 Mono 嵌入 API 不可行；"
              @"可放 offsets.json 或换未剥离符号的包体。");
        return NO;
    }
    gMono = api;
    return YES;
}

BOOL SCMonoReady(void) {
    return gMono != NULL;
}

#pragma mark - 类型/字段

MonoClass *SCMonoClass(NSString *imageName, NSString *ns, NSString *name) {
    if (!gMono) return NULL;
    MonoImage *img = gMono->image_loaded([imageName UTF8String]);
    if (!img) {
        SCLog(@"镜像未加载: %@", imageName);
        return NULL;
    }
    MonoClass *k = gMono->class_from_name(img, [ns UTF8String], [name UTF8String]);
    if (!k) {
        SCLog(@"类型未找到: %@.%@", ns, name);
    }
    return k;
}

MonoClassField *SCMonoField(MonoClass *klass, const char *name) {
    if (!gMono || !klass) return NULL;
    MonoClass *k = klass;
    int depth = 0;
    while (k && depth < 12) {
        MonoClassField *f = gMono->class_get_field_from_name(k, name);
        if (f) return f;
        if (!gMono->class_get_parent) break;
        k = gMono->class_get_parent(k);
        depth++;
    }
    return NULL;
}

void *SCMonoCompileMethod(NSString *imageName, const char *methodDesc) {
    if (!gMono || !gMono->method_desc_new || !gMono->method_desc_search_in_image || !gMono->compile_method) {
        SCLog(@"缺少方法解析相关符号，跳过 %s", methodDesc);
        return NULL;
    }
    MonoImage *img = gMono->image_loaded([imageName UTF8String]);
    if (!img) return NULL;
    MonoMethodDesc *desc = gMono->method_desc_new(methodDesc, 1);
    if (!desc) {
        SCLog(@"方法描述解析失败: %s", methodDesc);
        return NULL;
    }
    MonoMethod *m = gMono->method_desc_search_in_image(desc, img);
    if (!m) {
        SCLog(@"方法未找到: %s", methodDesc);
        return NULL;
    }
    void *code = gMono->compile_method(m);
    if (SCMonoCodeIsStub(code)) {
        SCLog(@"方法 %s 编译结果为 ret 桩(%p)，无法调用", methodDesc, code);
        return NULL;
    }
    return code;
}

BOOL SCMonoCodeIsStub(void *code) {
    if (!code) return YES;
    uint32_t insn = 0;
    memcpy(&insn, code, sizeof(insn));
    return insn == 0xD65F03C0u; // ret
}
