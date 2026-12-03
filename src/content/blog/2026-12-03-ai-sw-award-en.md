---
title: "OPDC Leader Kiha Lee Receives the Electronic Times President's Award at the 5th Korea AI·SW Engineer Awards"
date: 2026-12-03
description: "OPDC leader Kiha Lee received the Electronic Times President's Award at the 5th Korea AI·SW Engineer Awards for contributions to the eGovFrame, open-source developer tools, and knowledge sharing."
author: "OPDC"
tags: ["News", "Award", "eGovFrame", "Open Source"]
draft: false
locale: en
---

[Kiha Lee](/en/leaders/05-lee-kiha-en/), a leader of the Open Platform Developer Community (OPDC), received the **Electronic Times President's Award** at the **5th Korea AI·SW Engineer Awards** (제5회 대한민국 AI·SW 기술인 대상).

The ceremony took place on December 2, 2026, at the opening of the 11th Korea Software Expo, "AI×SoftWave 2026," held at COEX in Gangnam-gu, Seoul. The awards are organized by the Korea AI·Software Industry Association (KOSA). They began in 2022, and this year marks the fifth edition.

<figure>
  <img src="/img/blog/2026-ai-sw-award/award-group.jpg" alt="Recipients of the Electronic Times President's Award at the 5th Korea AI·SW Engineer Awards posing on stage with their certificates" loading="lazy" />
  <figcaption>Recipients of the Electronic Times President's Award</figcaption>
</figure>

> Related article (Korean): Electronic Times, [[Photo] The faces of the 5th Korea AI·SW Engineer Awards](https://www.etnews.com/20261202000423) (Dec 2, 2026)

## Award Ceremony Video

<figure>
  <video controls preload="metadata" playsinline poster="/img/blog/2026-ai-sw-award/award-ceremony-poster.jpg" style="width:100%;border-radius:0.5rem">
    <source src="/img/blog/2026-ai-sw-award/award-ceremony.mp4" type="video/mp4" />
    Your browser does not support video playback.
  </video>
  <figcaption>The Electronic Times President's Award presentation (49 seconds)</figcaption>
</figure>

## An Award for Community Work

There were ten recipients this year. All of the others were executives or technical leaders at companies; Kiha Lee was the only one introduced with a community affiliation rather than a company: <strong>"Leader, Open Platform Developer Community (OPDC)."</strong> The award recognizes open-source contributions and knowledge sharing rather than company work, which makes it meaningful for the whole community.

Kiha Lee previously received a Minister of the Interior and Safety Commendation in December 2021 for helping expand the use of the eGovFrame. This award focused on Kiha Lee's activities since then, from 2022 to 2026.

## Key Contributions

### 1. Improving eGovFrame Code and Deployment

- In 2026 alone, 217 pull requests by Kiha Lee were merged across 19 repositories in the official eGovFramework GitHub organization.
- Added a personal data masking utility (EgovPiiMaskUtil) to the common components. It handles six patterns — resident registration numbers, phone numbers, email addresses, card numbers, business registration numbers, and private IP addresses — with no external dependencies.
- Replaced plaintext credentials, such as database passwords, in template deployment configurations with environment variables and Kubernetes Secrets.
- Added Dockerfiles, docker-compose files, and Kubernetes manifests to five templates and the AI RAG project so they can be deployed as containers out of the box.
- Received contribution certificates of appreciation from the NIA eGovFrame Center four times (2021, 2022, 2023, and 2025).

### 2. Building and Publishing Developer Environment Tools

- **[K-PaaS Lite](https://github.com/dasomel/k-paas)**: Installs K-PaaS, an open cloud platform that normally requires multiple servers, on a single PC with one `vagrant up` command. Released in 2024 under the Apache 2.0 license, it supports both x86 and ARM (Apple Silicon).
- **[egovframe-launcher](https://github.com/dasomel/egovframe-launcher)**: A GUI tool that lets eGovFrame contributors go from cloning a project to building and running it without manually setting up a JDK, Tomcat, or a database.
- Seven projects — six Spring Boot starters and the launcher — are listed in [awesome-egovframe](https://github.com/eGovFramework/awesome-egovframe), the community project list maintained by the eGovFramework organization.

### 3. Laying the Groundwork for AI in eGovFrame

- Added HWP, HWPX, and DOCX document readers to the AI RAG project, so public administrative documents can feed retrieval-augmented generation (RAG) without separate conversion.
- Presented "Structural Changes in Development Environments in the AI Era and a Review of eGovFrame's Validity" at an expert advisory meeting held by the Ministry of the Interior and Safety and NIA on the next-generation eGovFrame.

### 4. Knowledge Sharing and Mentoring

- Has presented at eGovFrame Open Community technical and contribution seminars since 2014, and every year since 2021.
- Served as a mentor for the NIA eGovFrame contribution program (2021–2025) and the K-PaaS application contest (2022–2025).
- Spoke at events such as OpenInfra Days Korea and the Open Cloud Platform Summit, publishing all slides and source code.
- Since March 2026, Kiha Lee has been an adjunct professor at Tech University of Korea, teaching "SW Frameworks."

## Acceptance Remarks

> Open-source contributions are easy to overlook. A merged pull request is a single line in a commit log, and the build errors solved in a mentoring session often leave no record at all. I hope this award shows others on the same path that steady contributions can be recognized, even without a company title. My thanks go to the eGovFrame Open Community and OPDC leaders who contributed and reviewed alongside me.

OPDC will continue to support our members' open-source contributions and knowledge-sharing activities.

Congratulations on the award!
