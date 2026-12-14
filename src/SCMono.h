//
//  SCMono.h - 运行时按名字解析 Mono 嵌入 API
//
//  解析顺序：dlsym -> 当前进程所有 Mach-O 的 LC_SYMTAB 扫描 -> offsets.json 覆盖
//  注意：本作主程序已剥离符号表（实测 285 个导出 / 898 个符号，均无 mono_*），
//        因此在这份 IPA 上第 1、2 步会失败，只能靠 offsets.json 或换未剥离的包体。
//
#import <Foundation/Foundation.h>

#ifdef __cplusplus
extern "C" {
#endif

typedef void MonoDomain;
typedef void MonoImage;
typedef void MonoClass;
typedef void MonoObject;
typedef void MonoClassField;
typedef void MonoProperty;
typedef void MonoMethod;
typedef void MonoMethodDesc;

typedef struct SCMonoApi {
    MonoDomain     *(*get_root_domain)(void);
    MonoImage      *(*image_loaded)(const char *name);
    MonoClass      *(*class_from_name)(MonoImage *image, const char *ns, const char *name);
    MonoClass      *(*class_get_parent)(MonoClass *klass);
    MonoClass      *(*object_get_class)(MonoObject *obj);
    MonoClassField *(*class_get_field_from_name)(MonoClass *klass, const char *name);
    MonoProperty   *(*class_get_property_from_name)(MonoClass *klass, const char *name);
    void            (*field_get_value)(MonoObject *obj, MonoClassField *field, void *out);
    void            (*field_set_value)(MonoObject *obj, MonoClassField *field, void *val);
    MonoMethod     *(*property_get_get_method)(MonoProperty *prop);
    MonoMethod     *(*property_get_set_method)(MonoProperty *prop);
    MonoMethodDesc *(*method_desc_new)(const char *name, int include_namespace);
    MonoMethod     *(*method_desc_search_in_image)(MonoMethodDesc *desc, MonoImage *image);
    void           *(*compile_method)(MonoMethod *method);
    int             (*field_get_offset)(MonoClassField *field);
} SCMonoApi;

extern SCMonoApi *gMono;

/// 解析全部符号；成功返回 YES。缺哪个会在日志里逐条列出。
BOOL SCMonoLoad(void);
BOOL SCMonoReady(void);

/// 按名字取符号（dlsym / 符号表 / offsets.json）
void *SCSymbolFind(const char *name);

/// 载入镜像并取类型
MonoClass *SCMonoClass(NSString *imageName, NSString *ns, NSString *name);

/// 取字段（含向上遍历父类，Mono 的 mono_class_get_field_from_name 不查父类）
MonoClassField *SCMonoField(MonoClass *klass, const char *name);

/// 编译方法并做 stub 检查：返回 NULL 表示不可用（body 被剥离成 ret 桩）
void *SCMonoCompileMethod(NSString *imageName, const char *methodDesc);

/// 判断代码地址是否是被剥离后的 ret 桩
BOOL SCMonoCodeIsStub(void *code);

#ifdef __cplusplus
}
#endif
