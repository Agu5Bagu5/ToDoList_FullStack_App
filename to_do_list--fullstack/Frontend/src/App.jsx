import { useState } from "react";
import ActList from "./component/Act-list";
import AddPopup from "./component/Add-popup";
import "./style/style.css";

const App = () => {
  const [addPopup, setAddPopup] = useState(false);
  const [listReload, reloadList] = useState(false);
  const [delAct, setDelAct] = useState(false);

  return (
    <>
      <div className="container d-flex justify-content-center">
        <ActList
          setAddPopup={setAddPopup}
          setDelAct={setDelAct}
          delAct={delAct}
          reloadList={reloadList}
          reload={listReload}
        />
      </div>
      {addPopup && <AddPopup setAddPopup={setAddPopup} reload={reloadList} />}
    </>
  );
};

export default App;
