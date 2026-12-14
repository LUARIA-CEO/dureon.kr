// 게시 전에 채우는 값. 비어 있는 값을 쓰는 링크와 문구는 화면에 나오지 않는다.
// 한국어 페이지와 영문 페이지(en/)가 이 파일 하나를 함께 쓴다.
const SITE = {
  // Windows 설치 파일(.exe)을 올린 주소와 그 파일의 SHA-256.
  // 주소가 비어 있으면 내려받기 단추가 "곧 공개합니다"로 나온다.
  downloadWinUrl: "https://github.com/LUARIA-CEO/dureon/releases/download/v0.1.14-beta.1/Dureon-0.1.14-x64.exe",
  downloadWinSha256: "2c941b5feb8b591cacad06d2ea4ede3dfb2db4015cca3642b17e71871e22fb43",
  // macOS 설치 파일(.dmg)을 올린 주소와 SHA-256. Apple 실리콘용과 Intel용을 따로 적는다.
  // 주소가 비어 있으면 단추가 "준비 중"으로 나온다.
  downloadMacArmUrl: "",
  downloadMacArmSha256: "",
  downloadMacIntelUrl: "",
  downloadMacIntelSha256: "",
  // 소스 코드를 공개한 저장소 주소.
  sourceUrl: "https://github.com/LUARIA-CEO/dureon",
  // 운영자(법인 또는 개인) 이름과 문의처.
  operator: "",
  contactEmail: "hello@dureon.kr",
  // 보안 취약점을 받는 메일. 비워 두면 문의 메일을 쓴다.
  securityEmail: "security@dureon.kr",
  // 약관·처리방침·보안 정책의 시행일. 예: "2027-01-15".
  // 비어 있으면 세 문서 맨 위에 "시행 전 초안" 안내가 나온다.
  effectiveDate: "",
  // 개인정보 보호책임자. 예: "홍길동 (대표)". 연락처는 문의 메일을 함께 보여 준다.
  privacyOfficer: "",
  // 처리방침의 빈칸. 수집 서버를 열기 전에 채운다. 비어 있으면 "수집을 시작하기 전에 정합니다"로 나온다.
  // 예: retention "받은 날부터 3년. 그 전에 철회하면 바로 지웁니다"
  //     recipients "○○ 주식회사 (한국어 AI 모델 학습·평가, 계약 종료 때까지)"
  //     processors "○○클라우드 (수집 서버 운영, 서울 리전)"
  //     overseas   "없음"
  retention: "",
  recipients: "",
  processors: "",
  overseas: "",
  // 특허 출원번호. 예: "출원번호 10-2026-0000000". 비워 두면 "특허출원(심사 중)"만 나온다.
  // 등록 전에는 "특허"나 "특허받은"이라고 쓰지 않는다.
  patentApplication: "",
  // 수집 서버를 열고 앱에 그 주소를 넣어 배포했으면 true. false면 "미리보기" 안내가 나온다.
  collectorOpen: false,
};

SITE.securityEmail ||= SITE.contactEmail;

for (const link of document.querySelectorAll("[data-href]")) {
  const value = SITE[link.dataset.href];
  if (value) {
    link.setAttribute("href", link.dataset.href.endsWith("Email") ? `mailto:${value}` : value);
    link.removeAttribute("aria-disabled");
    // data-ready="@"이면 주소 자체를 글자로 보여 준다.
    if (link.dataset.ready) link.textContent = link.dataset.ready === "@" ? value : link.dataset.ready;
  } else if (link.dataset.pending) {
    link.textContent = link.dataset.pending;
    link.setAttribute("aria-disabled", "true");
    link.removeAttribute("href");
  } else {
    link.hidden = true;
  }
}

// data-unless에 적힌 값이 채워지면(참이면) 그 안내를 숨긴다.
for (const node of document.querySelectorAll("[data-unless]")) {
  if (SITE[node.dataset.unless]) node.hidden = true;
}

for (const node of document.querySelectorAll("[data-text]")) {
  const value = SITE[node.dataset.text];
  // 값이 있으면 바로 뒤의 대체 문구(data-fallback)를 숨기고, 없으면 대체 문구만 남긴다.
  const fallback = node.nextElementSibling?.hasAttribute("data-fallback") ? node.nextElementSibling : null;
  if (value) {
    node.textContent = value;
    if (fallback) fallback.hidden = true;
  } else {
    node.hidden = true;
  }
}

// 방문자의 컴퓨터에 맞는 내려받기 카드를 앞에 두고 표시한다.
// 휴대폰과 태블릿은 어느 쪽도 표시하지 않는다(iPad는 Mac으로 보고되므로 터치로 가린다).
const platform = navigator.userAgentData?.platform ?? navigator.platform ?? "";
const handheld =
  navigator.userAgentData?.mobile ??
  (/Android|iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.maxTouchPoints > 1);
const os = handheld ? "" : /mac/i.test(platform) ? "mac" : /win/i.test(platform) ? "win" : "";
for (const card of document.querySelectorAll("[data-os]")) {
  card.classList.toggle("current", card.dataset.os === os);
}
