import { FaPen, FaTrash, FaCheck, FaTimes } from "react-icons/fa";
import { getNetworkIcon, getSocialNetworkNames } from "../../utils/NeworkIcons";
import { Form } from "react-bootstrap";
import { useState, useEffect } from "react";

export default function SocialItem({ item, onEdit, onDelete, disabled }) {
  const [showEdit, setShowEdit] = useState(true);

  const [editValues, setEditValues] = useState({
    id: item.id,
    social_network: item.social_network,
    link_social_network: item.link_social_network
  });

  const handleSave = () => {
    onEdit(editValues);
    setShowEdit(true);
  };

  const handleCancel = () => {
    setEditValues({
      social_network: item.social_network,
      link_social_network: item.link_social_network
    });
    setShowEdit(true);
  };

  useEffect(() => {
    setEditValues({
      id: item.id,
      social_network: item.social_network,
      link_social_network: item.link_social_network
    });
  }, [item]);

  return (
    <div
      className="pconfig-input-trigger d-flex justify-content-between align-items-center mb-2 w-100 py-2 px-3"
      style={{ cursor: "default", minHeight: "auto" }}
    >
      {showEdit ? (
        <>
          <div className="d-flex align-items-center gap-3 overflow-hidden">
            <div className="fs-5 text-white-50 d-flex align-items-center">
              <a href={item.link_social_network} target="_blank" rel="noopener noreferrer">
                {getNetworkIcon(item.social_network)}
              </a>
            </div>

            <div className="d-flex flex-column" style={{ minWidth: 0 }}>
              <span className="fw-bold text-white text-truncate">
                {item.social_network}
              </span>

              {item.link_social_network && (
                <small className="text-white-50 text-truncate font-monospace" style={{ fontSize: '0.75rem' }}>
                  {item.link_social_network}
                </small>
              )}
            </div>
          </div>

          <div className="d-flex gap-2 ms-2">
            <button
              disabled={disabled}
              onClick={() => setShowEdit(false)}
              className="btn btn-sm pconfig-btn-outline text-info border-0"
              title="Editar"
              style={{ width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              <FaPen size={14} />
            </button>

            <button
              disabled={disabled}
              onClick={() => onDelete(item.id)}
              className="btn btn-sm pconfig-btn-outline text-danger border-0"
              title="Eliminar"
              style={{ width: "32px", height: "32px", display: "flex", alignItems: "center", justifyContent: "center" }}
            >
              <FaTrash size={14} />
            </button>
          </div>
        </>
      ) : (
        <div className="d-flex w-100 gap-2 align-items-center">
          <div className="flex-grow-1 d-flex flex-column gap-1">
            <select
              value={editValues.social_network}
              onChange={(e) => setEditValues({ ...editValues, social_network: e.target.value })}
              className="form-select form-select-sm bg-dark text-white border-secondary"
            >
              <option value="">Elegir red...</option>
              {getSocialNetworkNames().map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
            <Form.Control
              size="sm"
              value={editValues.link_social_network}
              onChange={(e) => setEditValues({ ...editValues, link_social_network: e.target.value })}
              className="bg-dark text-white border-secondary"
            />
          </div>
          <div className="d-flex flex-column gap-1">
            <button onClick={handleSave} className="btn btn-sm btn-success border-0"><FaCheck size={14} /></button>
            <button onClick={handleCancel} className="btn btn-sm btn-secondary border-0"><FaTimes size={14} /></button>
          </div>
        </div>
      )}
    </div>
  );
}