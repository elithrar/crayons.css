import { useState } from "react";
import { Button, Toast } from "crayons.css";
import "crayons.css/styles.css";

function StarButton() {
  const [starred, setStarred] = useState(false);
  const { add, close } = Toast.useToastManager();

  function toggle() {
    setStarred(!starred);
    add({
      id: "star",
      title: starred ? "Star removed" : "Star added",
      actionProps: {
        children: "Undo",
        onClick: () => {
          setStarred(starred);
          close("star");
        },
      },
    });
  }

  return <Button onClick={toggle}>{starred ? "Remove star" : "Add a star"}</Button>;
}

export default function Favorites() {
  return (
    <Toast.Provider>
      <StarButton />
    </Toast.Provider>
  );
}
