# Peace Story

For every dream in the world.

Astro와 Tailwind CSS로 만든 한국어·영어 블로그입니다. 글은 저장소 안의 MDX 파일로 관리합니다.

## Peace Story의 역할과 디자인

개인 홈페이지의 글 공간입니다. 소개와 포트폴리오는 본사이트에서 다룹니다. 일상과 생각, 취미, 개발 경험을 한 목록에 발행하고 태그로 묶습니다. 본사이트와 연결할 주소는 아직 정하지 않았습니다. 현재 링크는 사이트 루트를 기준으로 합니다.

- [공통 스타일](src/styles/global.css)에서 색과 서체를 관리합니다. 밝은 바탕에는 울트라마린 `#2535D5`, 짙은 남색 바탕에는 `#99ADFF`를 씁니다. 제목과 링크, 선택한 메뉴에 강조색을 쓰고 긴 글은 본문색으로 표시합니다.
- 헤더 이름과 슬로건은 Outfit, 본문은 Pretendard를 사용합니다. 헤더, 목록, 글 상세의 표지와 본문, 하단 구분선은 모두 최대 58rem(기본 928px)으로 맞춥니다.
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

- 한국어 글만 먼저 올려도 됩니다. 영어판은 `src/content/blogs/en/`에 두고 `locale`을 `en`으로 바꿉니다. 두 글의 `translationKey`가 같으면 언어 전환 메뉴에서 서로 연결됩니다. 번역이 없으면 메뉴에 번역이 없다는 안내와 해당 언어의 글 목록 링크가 표시됩니다. 태그 페이지에서는 같은 주소의 태그로 연결하고, 없으면 해당 언어의 태그 목록으로 안내합니다.
- 같은 언어에서 각 글의 `translationKey`는 고유해야 합니다. 공개 후에는 기존 링크가 유지되도록 파일명을 그대로 둡니다.
- 모든 글이 빌드와 RSS에 포함됩니다. 초안은 콘텐츠 폴더 밖에서 작성하고 완성된 글만 넣습니다.

## 목록과 태그

홈과 태그별 목록은 발행일이 늦은 글부터 표시합니다. `excerpt`와 `tags`는 생략할 수 있습니다. 목록에는 요약문을 최대 세 줄까지, 태그를 처음 네 개까지 표시합니다. 나머지 태그는 펼쳐 볼 수 있습니다.

빈 태그는 무시합니다. 한 글에서 같은 주소로 변환되는 태그는 처음 쓴 이름으로 한 번만 표시하고 집계합니다. 예를 들어 `Markdown`과 `markdown`은 같은 태그이며, `C`, `C++`, `C#`은 구분합니다.

## 본문 작성

제목은 글 상단에 자동으로 표시됩니다. 본문은 `##`로 시작하고 그 아래에 `###`을 사용합니다. 인용문에는 `>`를 붙이고 코드 블록에는 언어를 지정하면 구문 강조와 언어명이 표시됩니다. 코드 복사 버튼은 브라우저에서 클립보드 쓰기를 지원할 때 나타납니다.

사진에 설명이 필요하면 MDX에서 다음처럼 작성합니다. `alt`에는 사진의 내용을, `figcaption`에는 독자에게 보여줄 설명을 적습니다.

```mdx
<figure>
  <img src="/images/peace-story.png" alt="파란색 제도선으로 그린 Peace Story 글자" />
  <figcaption>Peace Story의 첫 번째 레터링</figcaption>
</figure>
```

소제목이 두 개 이상이면 목차가 생깁니다. 화면 너비가 88rem 이상이면 본문 왼쪽 여백에 펼쳐지고, 좁은 화면에서는 본문 위에서 열 수 있습니다. 상단 진행선은 본문만 기준으로 계산하며 본문이 한 화면에 들어오면 숨깁니다.

본문 전용 스타일은 [article.css](src/styles/article.css)에서 관리합니다.

## 변경 사항 확인

`bun run verify`는 정적 사이트를 빌드하고 홈 이동, 두 언어의 목록과 태그 페이지, 태그별 글 수와 순서, 내부 링크, 페이지 제목, 공유 이미지 경로와 RSS를 검사합니다. 언어 속성, 본문 바로가기의 포커스 대상, 이미지 대체 텍스트 속성, 테마 버튼의 상태 표시도 확인합니다. `bun run preview`로 빌드 결과를 열어 좁은 화면과 다크 모드도 확인합니다.

화면 변경 후에는 아래 항목을 브라우저에서 확인합니다.

- 320px와 375px에서 긴 제목, 태그, 표, 코드가 화면 전체를 가로로 밀어내지 않는지 확인합니다.
- 1407px와 1408px에서 본문 폭을 유지하며 목차가 접이식과 좌측 고정 사이에서 바뀌는지 확인합니다.
- Tab으로 본문 바로가기, 언어 메뉴, 테마, 목차, 복사, 맨 위로 이동을 확인합니다. 언어 메뉴에서 Escape를 누르면 선택 버튼에 초점이 돌아와야 합니다.
- 라이트·다크 모드에서 링크와 코드의 대비를 확인하고 언어 전환과 새로고침 후에도 선택한 테마가 유지되는지 확인합니다.

배포할 때는 빌드 환경의 `SITE_URL`에 실제 사이트 주소를 지정합니다. 기본값은 `http://localhost:4321`입니다. 배포할 폴더는 `dist/`입니다.

사이트 이름과 소개는 [src/constants.ts](src/constants.ts), 앱 이름은 [public/site.webmanifest](public/site.webmanifest), 기본 공유 이미지는 [public/images/peace-story.png](public/images/peace-story.png)에서 관리합니다.

Kiri 테마를 기반으로 제작했습니다. [MIT 라이선스](LICENSE)
