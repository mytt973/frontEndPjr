import "./Card.css";

export default function Card({ title, user, img }) {
  return (
    <section
      className="contentCard"
      style={{
        borderColor: "green",
        borderStyle: "solid",
        margin: 20,
        borderWidth: 2,
        borderRadius: 6,
        width: 251,
        backgroundColor: "#6CC349",
      }}
    >
      <img
        src={img ? img : "/img/MCHouse.png"}
        width={240}
        style={{ margin: 5 }}
      />
      <span>
        {" "}
        <p className="titleCard">{title}</p>
        <p className="textCard" style={{ marginLeft: 15 }}>
          {user}
        </p>
      </span>
    </section>
  );
}
