import { Row, Col } from "react-bootstrap";
import { FaSave } from "react-icons/fa";
import { getSocialNetworkNames } from "../../utils/NeworkIcons";

export default function SocialCreate({
  formData,
  setFormData,
  editingId,
  onSubmit
}) {
  return (
    <Row className="g-3 align-items-center">
      <Col xs={12} md={3}>
        <div className="pconfig-select-wrapper">
          <select
            name="social_network"
            value={formData.social_network}
            onChange={(e) =>
              setFormData({ ...formData, social_network: e.target.value })
            }
            disabled={!!editingId}
            className="pconfig-select-custom"
          >
            <option value="">Elegir red...</option>
            {getSocialNetworkNames().map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </div>
      </Col>

      <Col xs={12} md>
        <input
          name="link_social_network"
          value={formData.link_social_network}
          onChange={(e) =>
            setFormData({ ...formData, link_social_network: e.target.value })
          }
          className="pconfig-input-glass"
          placeholder="https://..."
          style={{ width: "100%" }}
        />
      </Col>

      <Col xs={12} md="auto">
        <button
          onClick={() => onSubmit(formData)}
          className="pconfig-btn-save pconfig-btn-icon"
          title={editingId ? "Guardar cambios" : "Agregar red"}
        >
          <FaSave />
        </button>
      </Col>
    </Row>
  );
}