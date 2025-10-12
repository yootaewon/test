import { useState, useEffect, useRef } from "react";
import LeaveType from "../components/LeaveCount";
import Table from "../components/Table";
import { toast, ToastContainer } from "react-toastify";
import api from "../api/AxiosInstance";
import RegisterModal from "../modal/LeaveRequestCount/RegisterModal";

const Leave = () => {
  const [items, setItems] = useState([]);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);
  const [size, setSize] = useState(5);
  const [registerModalOpen, setRegisterModalOpen] = useState(false);
  const registerModalRef = useRef(null);

  useEffect(() => {
    fetchData();
  }, [currentPage, size]);

  const fetchData = async () => {
    try {
      const res = await api.post(
        `/leave-request/select/history?page=${currentPage}&size=${size}`
      );
      setItems(res.data.content);
      setTotalPages(res.data.totalPages);
    } catch (err) {
      toast.error(err.response?.data || "서버 오류가 발생했습니다.");
    }
  };

  const headers = [
    { text: "제목", value: "title" },
    { text: "휴가 유형", value: "leaveType" },
    { text: "시작일", value: "startDate" },
    { text: "종료일", value: "endDate" },
    { text: "기간", value: "period" },
    { text: "행선지", value: "destination" },
    { text: "사유", value: "reason" },
    { text: "등록일", value: "regDateTime" },
  ];

  const registerModalToggle = () => setRegisterModalOpen(!registerModalOpen);

  return (
    <>
      <ToastContainer />
      <div className="container d-flex flex-column justify-content-center align-items-center min-vh-70">
        <LeaveType toast={toast} />
        <div className="w-100 d-flex justify-content-between mb-3">
          <div>
            <select
              onChange={(e) => setSize(e.target.value)}
              className="form-select w-auto"
              value={size}
            >
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="15">15</option>
              <option value="20">20</option>
            </select>
          </div>
          <div>
            <button className="btn btn-primary" onClick={registerModalToggle}>
              휴가 신청
            </button>
          </div>
        </div>
        <Table
          headers={headers}
          items={items}
          setCurrentPage={setCurrentPage}
          currentPage={currentPage}
          totalPages={totalPages}
          size={size}
        />
      </div>
      {registerModalOpen && (
        <RegisterModal
          modalBackground={registerModalRef}
          modalToggle={registerModalToggle}
          onUpdate={fetchData}
        />
      )}
    </>
  );
};

export default Leave;
