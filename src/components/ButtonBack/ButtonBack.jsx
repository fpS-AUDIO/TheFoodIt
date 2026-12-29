import { useNavigate } from "react-router-dom";
import Button from "../Button/Button";
import t from "../../i18n";

function ButtonBack() {
  const navigate = useNavigate();
  return (
    <Button
      type={"back"}
      onClick={(e) => {
        // preventing default behavior to not make sumbit the form
        e.preventDefault();
        // using programmatic navigation to return back (useNavigate hook)
        navigate(-1);
      }}
    >
      &larr; {t.back}
    </Button>
  );
}

export default ButtonBack;
