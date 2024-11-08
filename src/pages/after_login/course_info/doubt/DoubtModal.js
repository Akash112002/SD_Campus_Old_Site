import * as React from "react";
import Modal from "@mui/material/Modal";
import { RiQuestionnaireFill } from "react-icons/ri";
import "./Doubt.css";
import uploadPic from "../../../../assets/uploadpic.png";
import { IoClose } from "react-icons/io5";
import { CoursesData } from "../../../../context/courses/Courses";
import toast from "react-hot-toast";

export default function DoubtModal({ batchId, batchSlug, open, setOpen }) {
  //context
  const {
    createDoubt,
    createDoubtData,
    getSubjectOfBatch,
    subjectOfBatch,
    lecturesOfBatch,
    getLecturesOfSubject,
  } = React.useContext(CoursesData);

  //form input
  const [details, setDetails] = React.useState({
    batchId: batchId,
    subjectId: "",
    desc: "",
    lectureId: "",
  });

  //fetching subject
  React.useEffect(() => {
    if (batchSlug) {
      getSubjectOfBatch(batchSlug);
    }
  }, [batchSlug]);

  //fetching subject after subject selection
  React.useEffect(() => {
    if (details?.subjectId !== "") {
      getLecturesOfSubject(batchSlug, details?.subjectId);
    }
  }, [details?.subjectId]);

  React.useEffect(() => {
    if (lecturesOfBatch) {
      console.log(lecturesOfBatch);
    }
  }, [lecturesOfBatch]);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const [image, setImage] = React.useState(null);
  const [file, setFile] = React.useState(null);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setFile(file);
        setImage(e.target.result);
      };
      reader.readAsDataURL(file);
    }
  };
  const handleRemoveImage = () => {
    setImage(null);
  };

  //handling inputs
  const onChange = (e) => {
    const { value, name } = e.target;
    setDetails((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = () => {
    if (
      details?.desc !== "" &&
      details?.lectureId !== "" &&
      details?.subjectId !== ""
    ) {
      createDoubt(file, details);
    } else {
      toast.error("Fill all details..");
    }
    // createDoubt(image, details)
  };

  return (
    <div>
      <button onClick={handleOpen} className="ask-btn">
        Ask Your Doubt <RiQuestionnaireFill className="doubt-icon" />
      </button>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <div className="ask-doubt-wrapper">
          <div className="upload-wrapper">
            <div className="ask-modal-header">
              <h1>Raise a Doubt</h1>
              <IoClose className="doubt-icon" onClick={handleClose} />
            </div>
            <p style={{ border: "1px solid #efefef" }}></p>
            <div className="upload-container">
              <select name="subjectId" onChange={onChange}>
                <option>Select a Subject</option>
                {subjectOfBatch?.length > 0 ? (
                  subjectOfBatch?.map((item, index) => {
                    return (
                      <option key={index} value={item?.id}>
                        {item?.title}
                      </option>
                    );
                  })
                ) : (
                  <option>No Subjects</option>
                )}
              </select>
              {details?.subjectId !== "" && lecturesOfBatch && (
                <select name="lectureId" onChange={onChange}>
                  <option>Select a Lecture</option>
                  {lecturesOfBatch?.length > 0 ? (
                    lecturesOfBatch?.map((item, index) => {
                      return (
                        <option key={index} value={item?._id}>
                          {item?.lectureTitle}
                        </option>
                      );
                    })
                  ) : (
                    <option>No Subjects</option>
                  )}
                </select>
              )}

              <input
                type="text"
                name="desc"
                onChange={onChange}
                placeholder="Tell us more about the issue."
              />

              <div className="upload-container">
                <label className="upload-label">Attach Photos (Optional)</label>

                <div
                  className="upload-box"
                  onClick={() => document.getElementById("file-input").click()}
                >
                  {image ? (
                    <div className="image-preview-container">
                      <img
                        src={image}
                        alt="Uploaded"
                        className="uploaded-image"
                      />
                      <button
                        className="remove-btn"
                        onClick={handleRemoveImage}
                      >
                        &times;
                      </button>
                    </div>
                  ) : (
                    <img
                      src={uploadPic}
                      alt="uploadpic"
                      className="upload-pic-icon"
                    />
                  )}
                </div>
                <input
                  type="file"
                  id="file-input"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={handleImageUpload}
                />
              </div>

              <p className="upload-rule">You can upload up to 25MB</p>

              <p style={{ border: "1px solid #efefef" }}></p>

              <button className="doubt-submit" onClick={onSubmit}>
                Submit
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
