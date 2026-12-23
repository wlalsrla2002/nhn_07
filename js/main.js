// 스크롤 시 헤더 경계선
  const hd=document.getElementById('hd');
  addEventListener('scroll',()=>hd.classList.toggle('scrolled',scrollY>10),{passive:true});
  // 스크롤 등장 애니메이션 (지원하지 않는 환경에서는 콘텐츠를 바로 표시)
  const revealItems=document.querySelectorAll('.reveal');
  if('IntersectionObserver' in window){
    const io=new IntersectionObserver(es=>es.forEach(e=>{
      if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}
    }),{threshold:.12});
    revealItems.forEach(el=>io.observe(el));
  }else{
    revealItems.forEach(el=>el.classList.add('in'));
  }

  // 전체 펼치기 / 접기: 개별 카드 변경 시에도 버튼 상태 동기화
  const projects=Array.from(document.querySelectorAll('#project-list details.proj'));
  const toggle=document.getElementById('project-toggle');
  function syncProjectToggle(){
    const allOpen=projects.every(project=>project.open);
    toggle.textContent=allOpen?'전체 접기':'전체 펼치기';
    toggle.setAttribute('aria-expanded',String(allOpen));
  }
  toggle.addEventListener('click',()=>{
    const shouldOpen=!projects.every(project=>project.open);
    projects.forEach(project=>{project.open=shouldOpen});
    syncProjectToggle();
  });
  projects.forEach(project=>project.addEventListener('toggle',syncProjectToggle));
  syncProjectToggle();

  // 인쇄 직전 모든 카드를 열어 PDF 누락을 방지하고, 인쇄 종료 후 원래 상태 복원
  let printState=null;
  window.addEventListener('beforeprint',()=>{
    if(printState===null) printState=projects.map(project=>project.open);
    projects.forEach(project=>{project.open=true});
  });
  window.addEventListener('afterprint',()=>{
    if(printState!==null){
      projects.forEach((project,index)=>{project.open=printState[index]});
      printState=null;
      syncProjectToggle();
    }
  });
