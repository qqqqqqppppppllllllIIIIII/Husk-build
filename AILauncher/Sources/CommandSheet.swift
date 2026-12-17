import SwiftUI
import UIKit

/// 点击命令入口后弹出：用用户配置的同一套 Base URL / 模型 / API Key 现场问模型要命令，
/// 只在内存里渲染，不写历史、关闭即销毁，且依然只展示不执行。
struct CommandSheet: View {
    let language: String?
    let context: [ChatMessage]

    @EnvironmentObject private var store: ChatStore
    @Environment(\.dismiss) private var dismiss

    @State private var command = ""
    @State private var errorText: String?
    @State private var isLoading = false
    @State private var toastVisible = false

    private var label: String {
        (language?.isEmpty == false ? language! : "shell").lowercased()
    }

    var body: some View {
        ZStack {
            AuroraBackground()

            VStack(alignment: .leading, spacing: 12) {
                header
                content
                Spacer(minLength: 0)
                footer
            }
            .padding(16)

            if toastVisible {
                VStack {
                    Spacer()
                    Text("已复制")
                        .font(.system(size: 13, weight: .medium, design: .rounded))
                        .foregroundStyle(.white)
                        .padding(.horizontal, 14)
                        .padding(.vertical, 8)
                        .background(Capsule().fill(Color.black.opacity(0.65)))
                        .overlay(Capsule().strokeBorder(Color.white.opacity(0.14), lineWidth: 1))
                        .padding(.bottom, 74)
                        .transition(.opacity)
                }
            }
        }
        .presentationDetents([.medium, .large])
        .presentationDragIndicator(.visible)
        .preferredColorScheme(.dark)
        .task { await generate() }
    }

    private var header: some View {
        HStack(alignment: .top) {
            VStack(alignment: .leading, spacing: 3) {
                Text("临时渲染")
                    .font(.system(size: 19, weight: .semibold, design: .rounded))
                    .foregroundStyle(.white)
                Text("\(label) 命令 · 由 \(AISettings.model) 现场生成")
                    .font(.system(size: 11.5, weight: .regular, design: .rounded))
                    .foregroundStyle(.white.opacity(0.55))
                    .lineLimit(1)
            }

            Spacer(minLength: 8)

            Button {
                dismiss()
            } label: {
                Image(systemName: "xmark")
                    .font(.system(size: 12, weight: .bold))
                    .foregroundStyle(.white.opacity(0.85))
                    .frame(width: 34, height: 34)
            }
            .glassSurface(cornerRadius: 12)
        }
        .padding(.top, 8)
    }

    @ViewBuilder
    private var content: some View {
        if isLoading {
            HStack(spacing: 10) {
                ProgressView()
                    .tint(.white)
                Text("正在让模型生成命令…")
                    .font(.system(size: 13, weight: .regular, design: .rounded))
                    .foregroundStyle(.white.opacity(0.8))
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(.horizontal, 14)
            .padding(.vertical, 14)
            .glassSurface(cornerRadius: 18)
        } else if let errorText {
            VStack(alignment: .leading, spacing: 8) {
                HStack(spacing: 8) {
                    Image(systemName: "exclamationmark.triangle.fill")
                        .font(.system(size: 12, weight: .semibold))
                        .foregroundStyle(Color(red: 1.0, green: 0.72, blue: 0.35))
                    Text("生成失败")
                        .font(.system(size: 13, weight: .semibold, design: .rounded))
                        .foregroundStyle(.white)
                }
                Text(errorText)
                    .font(.system(size: 12.5, weight: .regular, design: .rounded))
                    .foregroundStyle(.white.opacity(0.75))
                    .fixedSize(horizontal: false, vertical: true)
            }
            .frame(maxWidth: .infinity, alignment: .leading)
            .padding(14)
            .glassSurface(cornerRadius: 18)
        } else if !command.isEmpty {
            VStack(alignment: .leading, spacing: 8) {
                TerminalCard(language: language, command: command) {
                    UIImpactFeedbackGenerator(style: .light).impactOccurred()
                    showToast()
                }

                Text("点击卡片复制整条命令")
                    .font(.system(size: 11, weight: .regular, design: .rounded))
                    .foregroundStyle(.white.opacity(0.45))
                    .padding(.horizontal, 4)
            }
        } else {
            Text("模型没有返回命令，试试重新生成。")
                .font(.system(size: 13, weight: .regular, design: .rounded))
                .foregroundStyle(.white.opacity(0.7))
                .padding(14)
                .frame(maxWidth: .infinity, alignment: .leading)
                .glassSurface(cornerRadius: 18)
        }
    }

    private var footer: some View {
        HStack(spacing: 10) {
            Text("仅展示，不执行 · 不写入历史，关闭即销毁")
                .font(.system(size: 11.5, weight: .regular, design: .rounded))
                .foregroundStyle(.white.opacity(0.5))
                .fixedSize(horizontal: false, vertical: true)

            Spacer(minLength: 4)

            Button {
                Task { await generate() }
            } label: {
                Label("重新生成", systemImage: "arrow.clockwise")
                    .font(.system(size: 12, weight: .medium, design: .rounded))
                    .foregroundStyle(.white.opacity(0.9))
                    .padding(.horizontal, 12)
                    .padding(.vertical, 9)
            }
            .disabled(isLoading)
            .glassSurface(cornerRadius: 14)
        }
        .padding(.bottom, 4)
    }

    @MainActor
    private func generate() async {
        guard !isLoading else { return }
        isLoading = true
        errorText = nil
        command = ""
        do {
            command = try await store.renderCommand(for: context)
        } catch {
            errorText = error.localizedDescription
        }
        isLoading = false
    }

    private func showToast() {
        withAnimation(.easeOut(duration: 0.15)) { toastVisible = true }
        DispatchQueue.main.asyncAfter(deadline: .now() + 1.5) {
            withAnimation(.easeIn(duration: 0.2)) { toastVisible = false }
        }
    }
}
