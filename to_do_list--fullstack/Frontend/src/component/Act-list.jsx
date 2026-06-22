import { Table, Alert } from "react-bootstrap";
import { useState, useEffect } from "react";
import ActionBar from "./Action-bar";
import axios from "axios";

const ActList = ({ setAddPopup, setDelAct, delAct, reload, reloadList }) => {
  const [act, setAct] = useState([]);

  const [del, setDel] = useState([]);

  const trClickDelControl = (aktivitas) => {
    if (delAct) {
      const tr = document.getElementById(aktivitas);
      if (!tr.className) {
        setDel([...del, aktivitas]);
      } else {
        setDel(del.filter((v) => v !== aktivitas));
      }
      tr.classList.toggle("del-act-selected");
    }
  };

  const fetchData = async () => {
    const result = await axios.get("http://localhost:3000");
    setAct(result.data);
  };

  const checkChangeHandler = async (e, aktivitas) => {
    await axios.put("http://localhost:3000/switch/status", {
      aktivitas,
      status: e.target.checked,
    });
    fetchData();
  };

  useEffect(() => {
    fetchData();
  }, [reload]);

  return (
    <div
      style={{ height: "100vh", width: "50rem", paddingTop: "15rem" }}
      className="fs-4 justify-content-center align-items-top d-flex"
    >
      <div className="d-flex justify-content-center align-items-top w-100">
        <div style={{ width: "700px" }} className="list-container">
          <Table bordered hover>
            <thead>
              <tr>
                <th className="text-center" style={{ width: "3rem" }}>
                  #
                </th>
                <th>Aktivitas</th>
                <th className="text-center" style={{ width: "5rem" }}>
                  Status
                </th>
              </tr>
            </thead>
            <tbody>
              {act.map((v, i) => {
                return (
                  <tr
                    key={v._id}
                    id={v.aktivitas}
                    onClick={() => trClickDelControl(v.aktivitas)}
                  >
                    <td className="text-center">{i + 1}</td>
                    <td>{v.aktivitas}</td>
                    <td className="text-center">
                      <input
                        style={{ width: "20px", height: "20px" }}
                        type="checkbox"
                        checked={v.status}
                        onChange={(e) => checkChangeHandler(e, v.aktivitas)}
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </Table>
          {!act.length && <Alert>Masih kosong. Ayo tambahkan!</Alert>}
        </div>
        <div className="action-bar ms-3">
          <ActionBar
            setAddPopup={setAddPopup}
            setDelAct={setDelAct}
            delAct={delAct}
            reloadList={reloadList}
            del={del}
            setDel={setDel}
          />
        </div>
      </div>
    </div>
  );
};

export default ActList;
