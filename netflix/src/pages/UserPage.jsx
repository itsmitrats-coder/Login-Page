export default function UserPage() {
  const trending = [
    {
      title: "Movie 1",
      img: "https://m.media-amazon.com/images/I/71niXI3lxlL._AC_UF894,1000_QL80_.jpg",
    },
    {
      title: "Movie 2",
      img: "https://m.media-amazon.com/images/I/81p+xe8cbnL._AC_UF1000,1000_QL80_.jpg",
    },
    {
      title: "Movie 3",
      img: "https://www.bing.com/images/search?view=detailV2&ccid=dDuutgyj&id=38AA08157A92C2D96288F62E3E754C812C111EEF&thid=OIP.dDuutgyjPPN5_-L14xQLmgHaKe&mediaurl=https%3a%2f%2fposterspy.com%2fwp-content%2fuploads%2f2023%2f06%2fSPIDER-MAN-HOMECOMING.jpg&exph=1080&expw=764&q=movie+poster+spiderman+homeocming&FORM=IRPRST&ck=9FF09F291C9B63D9803B5F2CCCFB466A&selectedIndex=1&itb=0",
    },
    {
      title: "Movie 4",
      img: "https://m.media-amazon.com/images/I/71c05lTE03L._AC_UF894,1000_QL80_.jpg",
    },
    {
      title: "Movie 5",
      img: "https://www.bing.com/ck/a?!&&p=6a105c287680da5713d9201b1c84e04bf229696a3fb2bf15f7ef943e82ad3033JmltdHM9MTc2Mjk5MjAwMA&ptn=3&ver=2&hsh=4&fclid=0f2c376f-f6eb-6a6d-1382-225cf7466b37&u=a1L2ltYWdlcy9zZWFyY2g_cT1iYXJiaWUrbW92aWUrcG9zdGVyJmlkPTM1OUY3NDA2MDJCNEQyRDY2NjcxOTg2NURFQTk4MzAxN0Y0Q0QzMjImRk9STT1JQUNGSVI&ntb=1",
    },
  ];

  return (
    <div>
      <div className="header">Netflix</div>

      <div className="movie-row">
        <h2>Trending Now</h2>
        <div className="movie-list">
          {trending.map((movie, index) => (
            <div key={index} className="movie-card">
              <img src={movie.img} alt={movie.title} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
