#!/usr/bin/env python3
"""把 src/ 下所有 .tsx/.ts/.css 文件里的伪 Tailwind 色档替换成标准色档。

伪色 → 标准色 映射表（基于 Tailwind v4 默认调色板 50/100/200/300/400/500/600/700/800/900/950）。
原则：
- "150/205/250/350/450" 这种意图是中间档 → 就近向上取整（200/300/400）
- "505/550/555" 这种"想比 500/600 深一点" → 500 或 600（视觉差异 < 5%）
- "650/705/750" 这种"想比 600/700 深" → 600 或 700
"""
import re
import sys
from pathlib import Path

# (color_family, fake_shade) -> standard_shade
# 用 tuple 排序保证长 key 在前（防止 150 抢先匹配 15 之类）
RULES = {
    # slate
    ('slate', '150'): '200',
    ('slate', '205'): '200',
    ('slate', '250'): '300',
    ('slate', '305'): '300',
    ('slate', '350'): '400',
    ('slate', '405'): '400',
    ('slate', '450'): '400',
    ('slate', '505'): '500',
    ('slate', '550'): '500',
    ('slate', '650'): '600',
    ('slate', '705'): '700',
    ('slate', '750'): '700',
    ('slate', '850'): '800',
    ('slate', '350'): '400',
    ('slate', '450'): '400',
    ('slate', '505'): '500',
    ('slate', '550'): '500',
    ('slate', '650'): '600',
    ('slate', '705'): '700',
    ('slate', '750'): '700',
    # indigo
    ('indigo', '55'):  '50',
    ('indigo', '105'): '100',
    ('indigo', '150'): '200',
    ('indigo', '350'): '400',
    ('indigo', '450'): '500',
    ('indigo', '505'): '500',
    ('indigo', '550'): '600',
    ('indigo', '555'): '600',
    ('indigo', '650'): '700',
    # indigo-950 是合法色档，跳过
    # emerald
    ('emerald', '150'): '200',
    ('emerald', '555'): '500',
    # sky
    ('sky', '105'): '100',
    ('sky', '150'): '200',
    # amber
    ('amber', '350'): '400',
}

# 构建正则：匹配 `{prefix}-{family}-{shade}{opt_tail}`
# prefix: bg- text- border- ring- from- to- via- outline- divide- shadow- fill- stroke- placeholder- accent- caret- decoration- (可能带 /opacity)
# 注意：class 上下文可能是 `border-indigo-500/20` 这种带斜杠透明度
# 我们匹配：word-boundary, (optional utility prefix-) family, shade, optional `/...`
FAMILIES = sorted({f for f, _ in RULES.keys()}, key=len, reverse=True)
PATTERN = re.compile(
    r'\b('
    + '|'.join(families := FAMILIES)
    + r')-('
    + '|'.join(fake for _, fake in RULES.keys())
    + r')((?:/\d+)?)\b'
)

def build_replacement(family: str, fake: str, tail: str) -> str:
    real = RULES[(family, fake)]
    return f"{family}-{real}{tail}"

def process_file(path: Path) -> tuple[int, str]:
    content = path.read_text(encoding='utf-8')
    changes = []

    def repl(m):
        family, fake, tail = m.group(1), m.group(2), m.group(3)
        new = build_replacement(family, fake, tail)
        changes.append((m.group(0), new))
        return new

    new_content = PATTERN.sub(repl, content)

    if changes:
        path.write_text(new_content, encoding='utf-8')

    return len(changes), '\n'.join(f"  {old} -> {new}" for old, new in changes)

def main():
    src = Path('src')
    if not src.exists():
        print(f"ERROR: {src.resolve()} 不存在", file=sys.stderr)
        sys.exit(1)

    total = 0
    import glob as _glob
    paths = []
    for ext in ('ts', 'tsx', 'css'):
        paths.extend(_glob.glob(str(src / '**' / f'*.{ext}'), recursive=True))
    for path in sorted(paths):
        path = Path(path)
        count, log = process_file(path)
        if count:
            rel = path.relative_to(src.parent)
            print(f"\n=== {rel} ({count} 处) ===")
            print(log)
            total += count

    print(f"\n[done] 共替换 {total} 处伪色")

if __name__ == '__main__':
    main()