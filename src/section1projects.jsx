import "./section1.css";
const Section1projects = () => {
  const datasection1 = [
    {
      id: 1,
      title: "Project 1",
      img: "/img/imgproject1.jpg",
      body: "Online Store in html & css",
    },
    {
      id: 2,
      title: "Project 2",
      img: "/img/imgproject2.png",
      body: "Online Store in Bootstrap",
    },
    {
      id: 3,
      title: "Project 3",
      img: "/img/imgproject3.png",
      body: "Online Store in JavaScript",
    },
    {
      id: 4,
      title: "Project 4",
      img: "/img/imgproject4.jpg",
      body: "Online Store in React",
    },
    {
      id: 5,
      title: "Project 5",
      img: "/img/imgproject5.png",
      body: "Online Store in Twaild",
    },
    {
      id: 6,
      title: "Project 6",
      img: "/img/imgproject6.png",
      body: "Online Store in css & React",
    },
  ];
  const datasectionwrite = datasection1.map((data) => {
    return (
      <div
        key={data.id}
        className="divdatasection1 col-sm-6 col-md-4"
        style={{
          backgroundImage: `url(${data.img})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="contentdatasection1">
            <h4>{data.title}</h4>
            <p>{data.body}</p>
        </div>
      </div>
    );
  });
  return (
    <div className="mt-5 section1 container">
      <div className="row gap-sm-3 gap-md-5">{datasectionwrite}</div>
    </div>
  );
};
export default Section1projects;
