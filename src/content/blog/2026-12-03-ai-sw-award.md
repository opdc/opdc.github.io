---
title: "이기하 리더, 제5회 대한민국 AI·SW 기술인 대상 전자신문사장상 수상"
date: 2026-12-03
description: "OPDC 이기하 리더가 전자정부 표준프레임워크 기여와 오픈소스 개발환경 도구 공개, 기술 전파 활동으로 제5회 대한민국 AI·SW 기술인 대상 전자신문사장상을 받았습니다."
author: "OPDC"
tags: ["소식", "수상", "표준프레임워크", "오픈소스"]
draft: false
locale: ko
---

(사)오픈플랫폼 개발자커뮤니티(OPDC)의 [이기하 리더](/leaders/05-lee-kiha/)가 **제5회 대한민국 AI·SW 기술인 대상 전자신문사장상**을 받았습니다.

시상식은 2026년 12월 2일 서울 강남구 코엑스에서 열린 제11회 대한민국 소프트웨어 대전 'AI×소프트웨이브 2026' 개막식에서 진행되었습니다. 대한민국 AI·SW 기술인 대상은 한국AI·SW산업협회가 주관하며, 2022년 시작해 올해 5회째를 맞았습니다.

<figure>
  <img src="/img/blog/2026-ai-sw-award/award-group.jpg" alt="제5회 대한민국 AI·SW 기술인 대상 전자신문사장상 시상 후 수상자들이 상장을 들고 기념촬영하는 모습" loading="lazy" />
  <figcaption>전자신문사장상 수상자 기념촬영</figcaption>
</figure>

> 관련 기사: 전자신문, [[포토] 제5회 대한민국 AI·SW 기술인 대상 영광의 얼굴](https://www.etnews.com/20261202000423) (2026.12.02)

## 시상식 영상

<figure>
  <video controls preload="metadata" playsinline poster="/img/blog/2026-ai-sw-award/award-ceremony-poster.jpg" style="width:100%;border-radius:0.5rem">
    <source src="/img/blog/2026-ai-sw-award/award-ceremony.mp4" type="video/mp4" />
    브라우저가 동영상 재생을 지원하지 않습니다.
  </video>
  <figcaption>전자신문사장상 시상 장면 (49초)</figcaption>
</figure>

## 커뮤니티 활동으로 받은 상

올해 수상자는 모두 10명입니다. 다른 수상자는 모두 기업 임원이나 기술 책임자였고, 이기하 리더만 소속이 기업이 아닌 <strong>'오픈플랫폼 개발자 커뮤니티 OPDC 리더'</strong>로 소개되었습니다. 회사 업무가 아니라 오픈소스 기여와 기술 전파 활동으로 받은 상이라는 점에서 커뮤니티에도 의미가 큽니다.

이기하 리더는 2021년 12월 표준프레임워크 이용 확산에 기여한 공로로 행정안전부 장관표창을 받았습니다. 이번 공적은 그 이후인 2022년부터 2026년까지의 활동을 중심으로 평가받았습니다.

## 주요 공적

### 1. 전자정부 표준프레임워크 코드·배포환경 개선

- 2026년 한 해 동안 eGovFramework 공식 GitHub 조직의 19개 저장소에 PR 217건이 병합되었습니다.
- 공통컴포넌트에 개인정보 마스킹 유틸리티(EgovPiiMaskUtil)를 추가했습니다. 주민등록번호·전화번호·이메일·카드번호·사업자등록번호·사설 IP 6개 패턴을 외부 의존성 없이 처리합니다.
- 템플릿 배포 설정에 평문으로 남아 있던 DB 비밀번호 등 자격증명을 환경변수와 Kubernetes Secret으로 바꿨습니다.
- 5개 템플릿과 AI RAG 프로젝트에 Dockerfile·docker-compose·Kubernetes 매니페스트를 추가해 컨테이너로 바로 배포할 수 있게 했습니다.
- NIA 표준프레임워크센터에서 컨트리뷰션 감사장을 네 차례(2021·2022·2023·2025) 받았습니다.

### 2. 개발환경 자동화 도구 개발·공개

- **[K-PaaS Lite](https://github.com/dasomel/k-paas)**: 여러 대의 서버가 필요한 개방형 클라우드 플랫폼 K-PaaS를 PC 한 대에서 `vagrant up` 명령 한 번으로 설치할 수 있게 만든 도구입니다. 2024년 Apache 2.0 라이선스로 공개했으며 x86과 ARM(Apple Silicon)을 모두 지원합니다.
- **[egovframe-launcher](https://github.com/dasomel/egovframe-launcher)**: 표준프레임워크 컨트리뷰터가 JDK·Tomcat·DB 환경 구성 없이 프로젝트 복제부터 빌드·기동까지 진행할 수 있는 GUI 도구입니다.
- Spring Boot 스타터 6종과 런처, 모두 7개 프로젝트가 eGovFramework 조직의 커뮤니티 프로젝트 목록 [awesome-egovframe](https://github.com/eGovFramework/awesome-egovframe)에 등재되었습니다.

### 3. 표준프레임워크의 AI 활용 기반 마련

- AI RAG 프로젝트에 HWP·HWPX·DOCX 문서 리더를 추가해 공공 행정문서를 별도 변환 없이 검색증강생성(RAG)에 연결할 수 있게 했습니다.
- 행정안전부·NIA 차세대 표준프레임워크 발전방안 전문가 자문회의에서 'AI 시대 개발 환경의 구조적 변화와 표준프레임워크 유효성 검토'를 발표했습니다.

### 4. 기술 전파와 인재양성

- 2014년부터 표준프레임워크 오픈커뮤니티 기술세미나와 컨트리뷰션 세미나에서 발표해 왔으며, 2021년부터는 해마다 발표했습니다.
- 2021–2025년 NIA 표준프레임워크 컨트리뷰션 멘토, 2022–2025년 K-PaaS 활용 공모전 멘토로 참여했습니다.
- OpenInfra Days Korea, Open Cloud Platform Summit 등에서 발표하고, 발표자료와 소스코드를 모두 공개했습니다.
- 2026년 3월부터 한국공학대학교 겸임교수로 'SW프레임워크' 교과를 맡고 있습니다.

## 수상 소감

> 오픈소스 기여는 눈에 잘 띄지 않습니다. 병합된 PR 한 건은 커밋 로그 한 줄이고, 멘토링에서 해결한 빌드 오류는 기록조차 남지 않는 경우가 많습니다. 이번 수상이 같은 길을 걷는 분들께 회사 직함이 없어도 꾸준히 기여하면 평가받을 수 있다는 근거가 되었으면 합니다. 함께 기여하고 리뷰해 주신 표준프레임워크 오픈커뮤니티와 OPDC 리더분들께 감사드립니다.

OPDC는 앞으로도 회원들의 오픈소스 기여와 기술 공유 활동을 응원하겠습니다.

수상을 진심으로 축하드립니다.
