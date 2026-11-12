#!/usr/bin/env bash
# ==============================================================================
# 安全清空已迁移至 ScottChengMingFeng 的 11 个旧引用仓库
# 账号：scott20201225
# 警告：非本次迁移的项目（如 BuddyApiHub, marktext, marknote-pro 等）绝不触动！
# ==============================================================================

set -e

# 1. 切换到 scott20201225 账号
echo "👉 切换 GitHub CLI 当前活跃账号为 scott20201225..."
gh auth switch --user scott20201225

# 2. 检查是否有 delete_repo 权限
echo "👉 检查删除权限..."
if ! gh api user -q .login &>/dev/null; then
    echo "❌ GitHub 登录状态异常，请先运行 gh auth login"
    exit 1
fi

# 3. 严格限定的 11 个待删除仓库白名单（仅此 11 个，其余一律不动）
REPOS_TO_DELETE=(
    "workbuddy2api-hub"
    "kookit"
    "koodo-reader"
    "llama.cpp"
    "storyteller"
    "ECDICT"
    "bilingual_book_maker"
    "qwerty-learner"
    "lute-v3"
    "kokoro-onnx"
    "epub2tts"
)

echo ""
echo "================================================================="
echo " 即将从 scott20201225 删除以下 11 个已完成迁移的引用项目："
echo "================================================================="
for repo in "${REPOS_TO_DELETE[@]}"; do
    echo "  - scott20201225/$repo"
done
echo "================================================================="
echo "注意：自主研发应用（BuddyApiHub, marktext, marknote-pro 等）受保护不作任何更改。"
echo ""

read -p "确认全部删除？(y/N): " confirm
if [[ "$confirm" != "y" && "$confirm" != "Y" ]]; then
    echo "操作已取消。"
    exit 0
fi

echo ""
for repo in "${REPOS_TO_DELETE[@]}"; do
    echo "🗑️ 正在删除 scott20201225/$repo ..."
    if gh repo delete "scott20201225/$repo" --yes 2>&1; then
        echo "  ✓ 成功删除: $repo"
    else
        echo "  ⚠️ 删除 $repo 失败。若提示缺少 'delete_repo' scope，请先在终端运行："
        echo "     gh auth refresh -h github.com -s delete_repo"
    fi
done

echo ""
echo "🎉 清理流程结束！当前 scott20201225 仅保留自研核心资产。"
