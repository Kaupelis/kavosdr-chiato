# Backup Policy

This project keeps restore points in Git before significant changes.

## Rules
- Before any larger change, create a backup tag on `main`.
- Tag format: `backup-YYYY-MM-DD-HHMM-short-note`.
- Push tag to GitHub immediately.
- If needed, restore project to a backup tag.

## Restore command
```bash
git checkout <backup-tag>
```

## Note
For normal work we continue on `main`, but backups are always available as tags in GitHub.
