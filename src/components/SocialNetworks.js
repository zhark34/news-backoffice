import { useState } from "react";

import { useSocialNetworks } from "../context/Social_Networks/UseSocialNetworks";
import SocialCreate from "../context/Social_Networks/SocialCreate";
import SocialList from "../context/Social_Networks/SocialList";
import PasswordModal from "../context/Social_Networks/PasswordModal";

export default function SocialNetworks() {
  const userId = localStorage.getItem("id");

  const {
    socialList,
    formData,
    editingId,
    isLoadingData,
    isSubmitting,
    setFormData,
    setSocialList,
    addOrUpdateLocal,
    saveAll,
    saveEdit,
    deleteSN,
    getData
  } = useSocialNetworks(userId);

  const [showModal, setShowModal] = useState(false);
  const [password, setPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [editingItem, setEditingItem] = useState(null);
  const [addItem, setAddItem] = useState(null);
  const [deleteId, setDeleteId] = useState(null);

  const [messageButton, setMessageButton] = useState("");

  const handleOpenAdd = (item) => {
    if (!item.social_network || !item.link_social_network) {
        return;
    }
    setAddItem(item);
    setMessageButton("Agregar Red Social");
    setPassword("");
    setPasswordError("");
    setShowModal(true);
  };

  const handleOpenEdit = (item) => {
    setEditingItem(item);
    setMessageButton("Editar Red Social")
    setPassword("");
    setPasswordError("");
    setShowModal(true);
  };

  const handleOpenDelete = (id) => {
    setDeleteId(id);
    setMessageButton("Eliminar Red Social");
    setPassword("");
    setPasswordError("");
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setPassword("");
    setPasswordError("");
  };

  const handleConfirm = async () => {
    if (!password) {
      setPasswordError("Debes ingresar tu contraseña.");
      return;
    }

    try {
      if (editingItem) {
        await saveEdit(editingItem, password);
        setSocialList(currentList => 
          currentList.map(item => item.id === editingItem.id ? editingItem : item)
        );
        setEditingItem(null);
      } else if (addItem) {
        await saveAll(addItem, password);
        addOrUpdateLocal();
        setAddItem(null);
      } else if (deleteId) { 
        await deleteSN(deleteId, password);
        
        setSocialList(list => list.filter(item => item.id !== deleteId));
        setDeleteId(null);
      }

      handleClose();
    } catch (e) {
      setPasswordError("Contraseña incorrecta o error de conexión.");
      console.log(e);
    }
  };

  return (
    <div className="w-100">

      <SocialCreate
        formData={formData}
        setFormData={setFormData}
        editingId={editingId}
        onSubmit={handleOpenAdd}
      />

      <div className="pconfig-divider"></div>

      <SocialList
        socialList={socialList}
        isLoading={isLoadingData}
        editingId={editingId}
        onEdit={handleOpenEdit}
        onDelete={handleOpenDelete}
        updateList={getData}
      />

      <PasswordModal
        show={showModal}
        onClose={handleClose}
        onConfirm={handleConfirm}
        password={password}
        setPassword={setPassword}
        error={passwordError}
        isSubmitting={isSubmitting}
        confirmText={messageButton}
      />
    </div>
  );
}
