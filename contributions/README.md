# 社区提交区

这里接收大众测评者的 `COMMUNITY-SUBMISSION`，不会自动计入严格运行 `runs/`，也不会单独产生 Strict Pass 结论。

建议目录：

```text
contributions/<github-name>/<run_id>/
├─ submission.md      # 按 .github/ISSUE_TEMPLATE/evaluation-submission.yml 填写
├─ response.md        # 执行者最终答复
├─ trace.txt          # 会话/命令日志（可脱敏凭据与私人路径）
└─ artifacts/         # diff、截图、报告等
```

要求与步骤见 [`../CALL-FOR-TESTERS.md`](../CALL-FOR-TESTERS.md)。不要在提交里放真实密钥、私人路径或未脱敏凭据；负向、持平、失败和超时结果同样欢迎。
