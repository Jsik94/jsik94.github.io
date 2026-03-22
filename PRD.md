# PRD: 개인 기술 블로그 (jsik94.github.io)

## 1. 개요

| 항목 | 내용 |
|------|------|
| **프로젝트명** | jsik94 기술 블로그 |
| **URL** | https://jsik94.github.io |
| **목적** | 개발 기술 정리 + 노트 아카이빙 |
| **작성일** | 2026-03-23 |

---

## 2. 기술 스택

| 레이어 | 기술 |
|------|------|
| **프레임워크** | Next.js 14+ (App Router) |
| **UI 라이브러리** | shadcn/ui |
| **스타일링** | Tailwind CSS |
| **콘텐츠** | MDX (Markdown + JSX) |
| **글 작성 도구** | Obsidian (별도 vault에서 작성 후 수동으로 posts/ 에 옮김) |
| **댓글** | giscus (GitHub Discussions 기반) |
| **CI/CD** | GitHub Actions |
| **호스팅** | GitHub Pages |
| **저장소** | github.com/Jsik94/jsik94.github.io |

---

## 3. 콘텐츠 작성 플로우

```
Obsidian에서 글 작성 (.md)  ← 별도 vault, 독립적으로 관리
        ↓
완성된 글을 posts/ 폴더에 수동으로 복사
이미지는 public/images/ 에 직접 커밋
        ↓
git commit & push (main)
        ↓
GitHub Actions 트리거
        ↓
Next.js 빌드 (next build)
        ↓
GitHub Pages 배포
        ↓
https://jsik94.github.io 반영
```

---

## 4. 프로젝트 구조

```
jsik94.github.io/
├── posts/                  # MDX 글 파일
│   ├── 2026-03-23-title.mdx
│   └── ...
├── public/
│   └── images/             # 글에 사용하는 이미지
├── src/
│   └── app/
│       ├── page.tsx              # / 홈
│       ├── blog/
│       │   ├── page.tsx          # /blog 글 목록
│       │   └── [slug]/
│       │       └── page.tsx      # /blog/[slug] 글 상세
│       ├── tags/
│       │   ├── page.tsx          # /tags 태그 목록
│       │   └── [tag]/
│       │       └── page.tsx      # /tags/[tag] 태그별 글 목록
│       └── about/
│           └── page.tsx          # /about 소개
├── .github/
│   └── workflows/
│       └── deploy.yml            # GitHub Actions 배포
└── next.config.js                # 정적 export 설정
```

---

## 5. 페이지 명세

### 5.1 홈 (`/`)
- 최신 글 N개 카드형으로 노출
- 간단한 소개 문구
- 태그 목록

### 5.2 블로그 목록 (`/blog`)
- 전체 글 목록 (날짜 역순)
- 태그 필터
- 글 제목 / 날짜 / 태그 / 요약 표시

### 5.3 글 상세 (`/blog/[slug]`)
- MDX 렌더링 (코드 하이라이팅 포함)
- 목차 (TOC)
- 이전글 / 다음글 네비게이션
- giscus 댓글
- 공유 버튼

### 5.4 태그 목록 (`/tags`)
- 태그별 글 개수 표시
- 태그 클릭 시 해당 태그 글 목록으로 이동

### 5.5 소개 (`/about`)
- 자기소개
- 기술 스택
- 연락처 / SNS 링크

---

## 6. 공통 기능

| 기능 | 설명 |
|------|------|
| **다크모드** | 토글 지원, 시스템 설정 감지 |
| **반응형** | 모바일 / 태블릿 / 데스크탑 |
| **코드 하이라이팅** | shiki 사용 |
| **SEO** | og:image, meta description, sitemap.xml, robots.txt |
| **댓글** | giscus (GitHub Discussions) |

---

## 7. MDX Frontmatter 규격

```yaml
---
title: "글 제목"
date: "2026-03-23"
tags: ["react", "nextjs"]
summary: "글 요약 (목록에서 표시)"
draft: false       # true면 빌드에서 제외
---
```

---

## 8. GitHub Actions 배포 플로우

```yaml
트리거: main 브랜치 push
  → Next.js 빌드 (next build)
  → /out 폴더 정적 파일 생성
  → GitHub Pages에 배포
```

---

## 9. 구현 순서

| 단계 | 작업 |
|------|------|
| 1 | GitHub 저장소 생성 (`jsik94.github.io`) |
| 2 | Next.js 프로젝트 init + shadcn/ui 세팅 |
| 3 | MDX 파싱 환경 구성 (contentlayer or next-mdx-remote) |
| 4 | 레이아웃 / 공통 컴포넌트 (헤더, 푸터, 다크모드) |
| 5 | 홈 페이지 |
| 6 | 블로그 목록 / 글 상세 페이지 |
| 7 | 태그 페이지 |
| 8 | giscus 댓글 연동 |
| 9 | SEO 설정 (sitemap, og:image) |
| 10 | GitHub Actions 배포 설정 |
| 11 | Obsidian-git 연동 가이드 작성 |

---

## 10. 미결 사항

- [ ] about 페이지 내용
