import DisplayCard from "../components/DisplayCard/DisplayCard.jsx";
import NextLF from "../components/nextLF/NextLF.jsx";
export default function Struct() {
  const urlParams = new URLSearchParams(window.location.search);
  let ini = 1;
  if (urlParams.get("init")) {
    ini = Number.parseInt(urlParams.get("init"));
  }
  if (typeof ini === "number") {
  } else ini = null;

  const isLast = urlParams.get("isLast") != null;
  console.log(ini);

  return (
    <>
      <p style={{ color: "white" }}>Structure publier</p>
      <DisplayCard />
      <div
        style={{
          textAlign: "center",
        }}
      >
        <br />
        <NextLF init={ini} isLast={isLast} />
      </div>
    </>
  );
}
