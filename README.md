# Peace Story

For every dream in the world.

Astro와 Tailwind CSS로 만든 한국어·영어 블로그입니다. 글은 저장소 안의 MDX 파일로 관리합니다.

## Peace Story의 역할과 디자인

개인 홈페이지의 글 공간입니다. 소개와 포트폴리오는 본사이트에서 다룹니다. 일상과 생각, 취미, 개발 경험을 한 목록에 발행하고 태그로 묶습니다. 본사이트와 연결할 주소는 아직 정하지 않았습니다. 현재 링크는 사이트 루트를 기준으로 합니다.

- [공통 스타일](src/styles/global.css)에서 색과 서체를 관리합니다. 밝은 바탕에는 울트라마린 `#2535D5`, 짙은 남색 바탕에는 `#99ADFF`를 씁니다. 제목과 링크, 선택한 메뉴에 강조색을 쓰고 긴 글은 본문색으로 표시합니다.
- 헤더 이름과 슬로건은 Outfit, 본문은 Pretendard를 사용합니다. 목록은 최대 58rem, 본문은 좌우 여백을 포함해 최대 46rem입니다.
- 헤더와 파비콘은 [사각형 심벌](public/favicon.svg)을 공유합니다. 홈의 [Peace Story 레터링](src/icons/wordmark.svg)은 대문자 높이, 소문자 높이, 기준선에 맞춰 그린 SVG입니다. [홈 상단](src/components/StoryMasthead.astro)에서 배경과 획 굵기를 조절합니다. 저작권 표기는 © Nuripeace입니다.
- `coverImage`를 생략하면 기존 그라데이션 표지를 사용합니다. [표지 선택 함수](src/utils/cover.ts)가 글 상단과 공유 이미지에 쓸 표지를 함께 결정합니다. 향후 문서 유형별 그라데이션을 추가할 때도 직접 지정한 표지를 우선합니다. 예제처럼 기본 표지 경로가 명시된 글은 해당 줄을 지워야 자동 선택이 적용됩니다.

## 로컬 실행

Node.js 22와 Bun으로 확인했습니다.

```sh
bun install --frozen-lockfile
bun run dev
```

[홈](http://localhost:4321/)에서 한국어 목록으로 이동합니다. 영어 목록은 [/en/](http://localhost:4321/en/)에 있습니다.

## 글 한 편 추가하기

1. [한국어 예제](src/content/blogs/ko/a-guide-to-editing-md-files.mdx)를 같은 폴더에 복사합니다. 파일명은 주소에 쓰이므로 `first-post.mdx`처럼 짧게 정합니다.
2. 파일 상단 정보를 아래처럼 바꾸고 본문을 작성합니다. 사진은 `src/content/blogs/images/`에 넣거나 기본 이미지를 사용합니다.
3. 미리보기에서 글과 태그를 확인하고 `bun run verify`를 실행합니다.

```yaml
---
title: 첫 번째 글
author: 필명
avatar: ../images/default-avatar.webp
publishedDate: 2026-01-01
excerpt: RSS와 공유 화면에 쓸 한 문장입니다.
tags: ["개발 기록", "Astro"]
locale: ko
translationKey: first-post
---
```

- 한국어 글만 먼저 올려도 됩니다. 영어판은 `src/content/blogs/en/`에 두고 `locale`을 `en`으로 바꿉니다. 두 글의 `translationKey`가 같으면 언어 전환 메뉴에서 서로 연결됩니다. 번역이 없으면 해당 언어의 홈으로 이동합니다.
- 같은 언어에서 각 글의 `translationKey`는 고유해야 합니다. 공개 후에는 기존 링크가 유지되도록 파일명을 그대로 둡니다.
- 모든 글이 빌드와 RSS에 포함됩니다. 초안은 콘텐츠 폴더 밖에서 작성하고 완성된 글만 넣습니다.

## 변경 사항 확인

`bun run verify`는 정적 사이트를 빌드하고 홈 이동, 두 언어의 목록과 태그 페이지, 내부 글·태그 링크, 페이지 제목, 공유 이미지 경로와 RSS를 검사합니다. `bun run preview`로 빌드 결과를 열어 좁은 화면과 다크 모드도 확인합니다.

배포할 때는 빌드 환경의 `SITE_URL`에 실제 사이트 주소를 지정합니다. 기본값은 `http://localhost:4321`입니다. 배포할 폴더는 `dist/`입니다.

사이트 이름과 소개는 [src/constants.ts](src/constants.ts), 앱 이름은 [public/site.webmanifest](public/site.webmanifest), 기본 공유 이미지는 [public/images/peace-story.png](public/images/peace-story.png)에서 관리합니다.

Kiri 테마를 기반으로 제작했습니다. [MIT 라이선스](LICENSE)
