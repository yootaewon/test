import { toast } from "react-toastify";
import { useState } from "react";
import api from "../../api/AxiosInstance";
const RegisterModal = ({ modalBackground, modalToggle, onUpdate }) => {
  const [form, setForm] = useState({
    leaveType: "연가",
    leaveDays: 0,
    reason: "",
  });

  const handleBackgroundClick = (e) => {
    if (e.target === modalBackground?.current) modalToggle();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const registerLeave = async () => {
    if (!form.reason.trim()) {
      toast.info("사유를 입력하세요.");
      return;
    } else if (form.leaveDays <= 0) {
      toast.info("최소 1일 이상 입력하세요.");
      return;
    }

    try {
      const res = await api.post("/leave-request/register", form);
      toast.success(res.data);
      modalToggle();
      onUpdate();
      setForm({
        leaveType: "연가",
        leaveDays: 0,
        reason: "",
      });
    } catch (err) {
      toast.error(err.response?.data || "서버 오류가 발생했습니다.");
    }
  };

  return (
    <div
      className="modal fade show d-block"
      tabIndex={-1}
      role="dialog"
      ref={modalBackground}
      style={{ backgroundColor: "rgba(0,0,0,0.4)" }}
      onClick={handleBackgroundClick}
    >
      <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable modal-lg">
        <div className="modal-content">
          <h5 className="modal-title">휴가 신청</h5>
          <section className="modal-body">
            <div className="mb-3">
              <div className="mb-3">
                <label className="form-label">제목</label>
                <input
                  type="number"
                  name="leaveDays"
                  className="form-control"
                  value={form.leaveDays}
                  onChange={handleChange}
                  min="1"
                />
              </div>
              <label className="form-label">유형</label>
              <select
                className="form-select"
                name="leaveType"
                value={form.leaveType}
                onChange={handleChange}
              >
                <option value="연가">연가</option>
                <option value="포상">포상</option>
                <option value="위로">위로</option>
              </select>
            </div>
            <div className="mb-3">
              <label className="form-label">시작일</label>
              <input
                type="number"
                name="leaveDays"
                className="form-control"
                value={form.leaveDays}
                onChange={handleChange}
                min="1"
              />
            </div>
            <div className="mb-3">
              <label className="form-label">종료일</label>
              <input
                type="text"
                name="reason"
                className="form-control"
                value={form.reason}
                onChange={handleChange}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">기간</label>
              <input
                type="text"
                name="reason"
                className="form-control"
                value={form.reason}
                onChange={handleChange}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">행선지</label>
              <input
                type="text"
                name="reason"
                className="form-control"
                value={form.reason}
                onChange={handleChange}
              />
            </div>
            <div className="mb-3">
              <label className="form-label">사유</label>
              <input
                type="text"
                name="reason"
                className="form-control"
                value={form.reason}
                onChange={handleChange}
              />
            </div>
          </section>
          <footer className="modal-footer">
            <button
              type="button"
              className="btn btn-primary"
              onClick={registerLeave}
              disabled={form.leaveDays <= 0 || !form.reason.trim()}
            >
              등록
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={modalToggle}
            >
              닫기
            </button>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default RegisterModal;
