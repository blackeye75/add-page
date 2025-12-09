import './App.css'
import Banner from './component/Banner.jsx'
import HomePage from './component/HomePage.jsx'
import Nav from './component/Nav.jsx'
import BlurText from "./component/BlurText.jsx";
import Card from './component/Card.jsx'
import StatsCardGrid from './component/StatsCardGrid.jsx';
import Carousel from './component/Carousel.jsx';

function App() {
  const data = [{ title: "Highly acclaimed career-led programs", image: "https://s3.ap-south-1.amazonaws.com/online.nmims.edu-v3/media_1730811486973.png", point1: "A two-decade legacy of providing career-focused education", point2: "Bringing the Excellence, Ethos and Pedagogy of Classroom Programs to the Online Learning Environment" }, { title: "Highly acclaimed career-led programs", image: "https://s3.ap-south-1.amazonaws.com/online.nmims.edu-v3/media_1730811486973.png", point1: "A two-decade legacy of providing career-focused education", point2: "Bringing the Excellence, Ethos and Pedagogy of Classroom Programs to the Online Learning Environment" }, { title: "Highly acclaimed career-led programs", image: "https://s3.ap-south-1.amazonaws.com/online.nmims.edu-v3/media_1730811486973.png", point1: "A two-decade legacy of providing career-focused education", point2: "Bringing the Excellence, Ethos and Pedagogy of Classroom Programs to the Online Learning Environment" }, { title: "Highly acclaimed career-led programs", image: "https://s3.ap-south-1.amazonaws.com/online.nmims.edu-v3/media_1730811486973.png", point1: "A two-decade legacy of providing career-focused education", point2: "Bringing the Excellence, Ethos and Pedagogy of Classroom Programs to the Online Learning Environment" }];

  const data2 = [{ image: "https://s3.ap-south-1.amazonaws.com/online.nmims.edu-v3/media_1732349937828.svg", span: "25%", text: "Salary Increase*" }, { image: "https://s3.ap-south-1.amazonaws.com/online.nmims.edu-v3/media_1732349937822.svg", span: "82k", text: "Distinguished Alumni" }, { image: "https://s3.ap-south-1.amazonaws.com/online.nmims.edu-v3/media_1732349937763.svg", span: "500+", text: "Hiring Partners" }, { image: "https://s3.ap-south-1.amazonaws.com/online.nmims.edu-v3/media_1732349937642.svg", span: "185k", text: "Students Empowered" },];

  return (
    <main className='' >
      <Nav />
      <HomePage />
      <Banner />
      {/* <Carousel/> */}
        <Carousel visibleCount={3} autoplay={false}>
        {data.map((d, i) => (
          <div key={i} className="snap-start space-x-2.5" style={{ scrollSnapAlign: "start" }}>
            {/* wrap to preserve spacing, the Card itself should be responsive */}
            <Card title={d.title} image={d.image} point1={d.point1} point2={d.point2} />
          </div>
        ))}
      </Carousel>
      <div className='flex justify-center mt-[20vh] ' >

        <BlurText
          text="Excellence In A Glimpse"
          delay={200}
          animateBy="words"
          direction="top"
          // onAnimationComplete={handleAnimationComplete}
          className="text-6xl font-semibold mb-8  "
        />
      </div>

      <div className="container mx-auto px-6">
        <StatsCardGrid data={data2} />
      </div>

    </main>
  )
}

export default App
