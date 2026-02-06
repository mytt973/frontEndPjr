export default function Input({ params }) {
  let txt = "texte";
  if (params == "mot de passe") {
    txt = "password";
  }
  return <input type={txt} className="conIn" placeholder={params} />;
}
