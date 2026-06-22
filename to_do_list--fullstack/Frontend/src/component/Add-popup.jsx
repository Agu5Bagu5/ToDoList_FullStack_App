import { Card, Button } from "react-bootstrap";
import axios from "axios";
import { useState } from "react";

const AddPopup = ({ setAddPopup, reload }) => {
  const [msg, setMsg] = useState("");

  const postData = async (e) => {
    const aktivitas = e.target.aktivitas.value;

    if (!aktivitas.trim()) {
      e.target.aktivitas.value = "";
      return;
    }

    const result = (
      await axios.post("http://localhost:3000/add", { aktivitas })
    ).data;

    e.target.aktivitas.value = "";

    if (!result.status) {
      if (result.duplicate) {
        setMsg(`Aktivitas sudah ditambahkan.`);
      } else {
        setMsg(`Error: ${result.contain}`);
      }
    } else {
      setMsg("");
      reload((v) => !v);
    }
  };

  return (
    <div className="add-popup d-flex justify-content-center align-items-top pt-3">
      <Card
        style={{ width: "50rem" }}
        className="d-flex justifuy-content-center"
      >
        <Card.Body>
          <form onSubmit={postData} action="#" className="d-flex">
            <label htmlFor="aktivitas" className="h4">
              Aktivitas
            </label>
            <input type="text" id="aktivitas" />
            <p className={msg && "text-danger"}>
              {msg ? msg : "Janlup dikerjakan."}
            </p>
            <div>
              <Button type="submit" className="me-2">
                Tambah
              </Button>
              <Button
                variant="danger"
                onClick={() => {
                  setAddPopup(false);
                }}
              >
                Batal
              </Button>
            </div>
          </form>
        </Card.Body>
      </Card>
    </div>
  );
};

export default AddPopup;
