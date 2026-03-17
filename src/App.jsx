// function App(){
//   const name = "강현";

//   return <h1> {name} </h1>;

// }
// export default App


//---------------------------------------------------------------------


// function App(){
//   const food = "김치볶음밥";

//   return (
//     <div>
//       <h1>제목 : 오늘의 메뉴</h1>
//       <p> 내용 : {food} </p>
//       <h1>강아지 사진은 덤 움하하</h1>
//       <img src="dog.jpg" width={150} alt="강아지" />
//     </div>
//   )
// }
// export default App


//-----------------------------------------------------------


// function App(){
//   return (
//     <div className="card">
//       <h2>프로필</h2>
//       <p>프런트엔드 개발자</p>
//     </div>
//   );
// }
// export default App


//------------------------------------------------------------------


// function App(){
//   return (
//     <img src="https://contents.creators.mypetlife.co.kr/content/uploads/2020/01/26005945/800_1731_599.jpg">
//     </img>
//   )
// }
// export default App


//----------------------------------------------------------------


// function App(){
//   return (
//     <img src="dog.jpg">
//     </img>
//   )
// }
// export default App


//-------------------------------------------------


// function App(){
//   return (
//     <img src="dog.jpg">
//     </img>
//   )
// }
// export default App


//-------------------------------------------------


// function App(){
//   const food = "김치볶음밥";

//   return (
//     <div>
//       <h1>제목 : 오늘의 메뉴</h1>
//       <p> 내용 : {food} </p>
//       <h1>강아지 사진은 덤 움하하</h1>
//       <img src="dog.jpg" width={150} alt="강아지" />
//     </div>
//   )
// }
// export default App

//npm run dev


//--------------------------------------


// function App(){
//   const food = "치킨";
//   const price = 20000;

//   return (<h1>{food} 가격은 {price} 입니다. </h1>);
// }
// export default App


//------------------------------------------


// function App(){
//   return (
  //  <div>
  //   <h2>내 취미</h2>
  //   <ul>
  //     <li>게임</li>
  //     <li>운동</li>
  //     <li>영화</li>
  //   </ul>
  //  </div>
//   );
// }
// export default App


//-------------------------------------------------


// function App(){
//   return (
//    <div style={{color: "blue",fontSize: "20px"}}>
//      스타일 적용 연습
//    </div>
//   );
// }
// export default App


//-------------------------------------------------


// function App(){
//   const name = "이강현";
//   const age = 23;
//   const hobby ="drive";
//   return (
//     <div>
//       <div style={{color : "blue"}}>이름: {name} </div>
//       <h1>나이:  {age} </h1>
//       <p>취미: {hobby} </p>
//     </div>
//   );
// }
// export default App


//---------------------------------------


function App(){
  const name = "이강현";
  const age = 23;
  const major ="컴퓨터소프트웨어 공학";
  const hblist = ["게임", "운전", "운동"];
  return (
    <div
    style={{
      border:"3px solid black",
      padding : "100px",
      width : "300px",
      backgroundColor : "pink"
    }}>
      <h1 style={{fontSize: "70px"}}>프로필</h1>
      <br>
      </br>
      <h2 style={{color: "blue"}}>이름: {name} </h2>
      <h2 style={{color: "yellow", fontSize: "30px"}}>나이: {age} </h2>
      <p>전공: {major}</p>
       <h2>내 취미</h2>
      <ul style={{color: "blue"}}>
        <li>{hblist[0]}</li>
        <li>{hblist[1]}</li>
        <li>{hblist[2]}</li>
      </ul>
    </div>
  );
}
export default App