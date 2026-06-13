import Card from './components/Card'

const App = () => {
  const jobOpenings = [
  {
    brandLogo: "https://i.pinimg.com/736x/45/20/dd/4520ddfc56208707045c56232e946f7f.jpg",
    companyName: "Google",
    datePosted: "3 days ago",
    post: "Frontend Developer",
    tag1: "Full-Time",
    tag2: "Junior Level",
    pay: "$45/hr",
    location: "Bangalore, India"
  },
  {
    brandLogo: "https://i.pinimg.com/1200x/0a/db/09/0adb09b6580d9c13a6fd4af026649940.jpg",
    companyName: "Meta",
    datePosted: "1 week ago",
    post: "React Developer",
    tag1: "Full-Time",
    tag2: "Mid Level",
    pay: "$55/hr",
    location: "Mumbai, India"
  },
  {
    brandLogo: "https://i.pinimg.com/1200x/5a/62/70/5a62706bc5603694b1bd08acc40d3096.jpg",
    companyName: "Amazon",
    datePosted: "5 days ago",
    post: "Software Development Engineer",
    tag1: "Full-Time",
    tag2: "Junior Level",
    pay: "$50/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://i.pinimg.com/736x/60/6b/c0/606bc0717982547e555a514b479365a0.jpg",
    companyName: "Apple",
    datePosted: "2 weeks ago",
    post: "iOS Developer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: "$75/hr",
    location: "Bengaluru, India"
  },
  {
    brandLogo: "https://i.pinimg.com/1200x/72/a0/50/72a0500ff35991d147a6b48e4bffc721.jpg",
    companyName: "Netflix",
    datePosted: "4 days ago",
    post: "Backend Engineer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: "$85/hr",
    location: "Remote"
  },
  {
    brandLogo: "https://i.pinimg.com/736x/15/cf/7f/15cf7f65d56e8fcf16fa08e45ceae81d.jpg",
    companyName: "Microsoft",
    datePosted: "6 days ago",
    post: "Cloud Engineer",
    tag1: "Full-Time",
    tag2: "Mid Level",
    pay: "$60/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://i.pinimg.com/1200x/55/4f/68/554f682b3b9f1281542e7951283f2829.jpg",
    companyName: "NVIDIA",
    datePosted: "10 days ago",
    post: "AI/ML Engineer",
    tag1: "Full-Time",
    tag2: "Senior Level",
    pay: "$90/hr",
    location: "Pune, India"
  },
  {
    brandLogo: "https://i.pinimg.com/736x/4c/da/0b/4cda0b662effeca9c714884a3bc47ce1.jpg",
    companyName: "Adobe",
    datePosted: "2 days ago",
    post: "UI Engineer",
    tag1: "Part-Time",
    tag2: "Junior Level",
    pay: "$40/hr",
    location: "Noida, India"
  },
  {
    brandLogo: "https://i.pinimg.com/736x/0e/91/e6/0e91e6c53e2a7ac9b6465f5e5bbf8989.jpg",
    companyName: "Uber",
    datePosted: "3 weeks ago",
    post: "Data Engineer",
    tag1: "Full-Time",
    tag2: "Mid Level",
    pay: "$65/hr",
    location: "Hyderabad, India"
  },
  {
    brandLogo: "https://i.pinimg.com/1200x/07/91/6e/07916e8763ff503f2965b9a5b9622215.jpg",
    companyName: "Salesforce",
    datePosted: "1 week ago",
    post: "Full Stack Developer",
    tag1: "Full-Time",
    tag2: "Junior Level",
    pay: "$48/hr",
    location: "Bangalore, India"
  }
];
  return (
    <div className='parent'>
      {jobOpenings.map(function(elem){

        return <Card company={elem.companyName} post={elem.post} bralo = {elem.brandLogo} tg1 = {elem.tag1} tg2 = {elem.tag2} pay={elem.pay} location= {elem.location} date={elem.datePosted}/>
      })}
    </div>
  )
}

export default App

