$(document).ready(function(){
  // 변수 선언
  let mainMenu = ".depth1";
  let subMenu = ".depth2";
  const speed = 300;


  // 언어선택 : 언어선택 버튼을 클릭하면 언어리스트가 슬라이드(토글)
  $(".lang-btn").click(function(){
    $(this).next().slideToggle(speed);
  });
  // PC GNB구현 : depth1에 마우스가 진입하면 depth2가 슬라이드다운
  $(mainMenu).mouseenter(function(){
    $(this).children(subMenu).stop().slideDown(speed);
  });
  $(mainMenu).mouseleave(function(){
    $(this).children(subMenu).stop().slideUp(speed);
  });

  // 사이트맵, 모바일 GNB 구현
  const smMainMenu = ".sm-depth1";
  const smSubMenu = ".sm-depth2";
  $(smMainMenu).click(function(){
    $(this).find(smSubMenu).toggle(300);
  });
});