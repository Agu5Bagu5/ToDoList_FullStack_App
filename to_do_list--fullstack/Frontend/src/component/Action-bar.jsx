import axios from "axios";

const ActionBar = ({
  setAddPopup,
  setDelAct,
  delAct,
  del,
  reloadList,
  setDel,
}) => {
  const delButtonClick = async () => {
    if (!delAct) {
      setDelAct(true);
      return;
    }
    const data = { targets: del };
    const result = await axios.delete("http://localhost:3000/del", { data });
    if (result.data.status) {
      setDelAct(false);
      reloadList((v) => !v);
      return;
    }
    alert(`Error: ${result.data.contain}`);
  };

  const batalDelBtnClck = () => {
    if (delAct) {
      setDel([]);

      const allTr = document.querySelectorAll("table tbody tr");
      allTr.forEach((v) => {
        v.classList.remove("del-act-selected");
      });

      setDelAct(false);
    }
  };

  return (
    <div>
      <button
        className="btn btn-primary"
        onClick={() => {
          setAddPopup(true);
        }}
      >
        <i className="bi bi-plus-circle-fill fs-4 mb-2"></i>
      </button>
      <div>
        <button className="btn btn-danger mt-2" onClick={delButtonClick}>
          <i className="bi bi-trash3-fill fs-4"></i>
        </button>
        <button
          className={`btn btn-success ${delAct ? "active" : ""}`}
          onClick={batalDelBtnClck}
        >
          Batal
        </button>
      </div>
    </div>
  );
};

export default ActionBar;
