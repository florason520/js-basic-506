// 변수를 선언하고 할당한다.
// 요소 선택하기
const languageWrap = document.querySelector(".language-wrap");
// console.log(languageWrap);
const languageBtn = languageWrap.querySelector(".button");
// console.log(languageBtn);
const languageLayer = languageWrap.querySelector(".language-layer")
// console.log(languageLayer)

// 클릭 이벤트 리스너 추가
languageBtn.addEventListener("click", () => {
// 언어 선택 버튼을 클릭할 때마다 is-open 클래스를 추가 또는 제거
  languageWrap.classList.toggle("is-open");
  console.log("언어선택 버튼 클릭했습니다!");
 // 현재 상태를 반대로 변경
 const isExpanded = languageBtn.getAttribute("aria-expanded") === "true";


 // aria-expanded 상태 변경
 languageBtn.setAttribute("aria-expanded", !isExpanded);


 // 실제 콘텐츠 표시 여부 변경
 languageLayer.hidden = isExpanded;
 
// 클릭 이벤트 리스너 추가
languageBtn.addEventListener("click", () => {
 // 언어 선택 버튼을 클릭 할 때마다 is-open 클래스를 추가 또는 제거
 languageWrap.classList.toggle("is-open");
 //  console.log("언어 선택 버튼 클릭");

 // 클릭 이벤트 리스너 추가
languageBtn.addEventListener("click", () => {
 // 언어 선택 버튼을 클릭 할 때마다 is-open 클래스를 추가 또는 제거
 let isOpen = languageWrap.classList.toggle("is-open");


 // aria-expanded 상태 변경
 languageBtn.setAttribute("aria-expanded", !isOpen);
 // 클릭 이벤트 리스너 추가
languageBtn.addEventListener("click", () => {
 // 언어 선택 버튼을 클릭 할 때마다 is-open 클래스를 추가 또는 제거
 const isOpen = languageWrap.classList.toggle("is-open");
 console.log(isOpen);


 // aria-expanded 상태 변경
 languageBtn.setAttribute("aria-expanded", !isOpen);
});
});


 // 웹 접근성 고려
 const isExpanded = languageBtn.getAttribute("aria-expanded") === "true";


 // aria-expanded 상태 변경
 languageBtn.setAttribute("aria-expanded", !isExpanded);
});
});

// 스터디 알림 모달
// const modal = document.querySelector(".modal");
// const modalClose = document.querySelector(".modal-close");

// const closeModal = () => {
//   modal.classList.add("close");
// };

// modalClose.addEventListener("click", closeModal);
// modal.addEventListener("click", (e) => {
//   if (e.target === modal) closeModal();
// });
