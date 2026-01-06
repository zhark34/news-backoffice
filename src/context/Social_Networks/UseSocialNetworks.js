import { useState, useEffect } from "react";
import { AddSocialNetworks } from "../../services/AddSocialNetworks";
import { UpdateSocialNetworks } from "../../services/UpdateSocialNetworks";
import { DeleteSocialNetworks } from "../../services/DeleteSocialNetworks";
import { HandleUpdateNameResponse } from "../../utils/handle_response/UpdateHandleResponse";
import { getSocialNetworks } from "../../services/GetSocialNetworks";

export function useSocialNetworks(userId) {
  const [socialList, setSocialList] = useState([]);
  const [formData, setFormData] = useState({ social_network: "", link_social_network: "" });
  const [editingId, setEditingId] = useState(null);
  const [isLoadingData, setIsLoadingData] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const getData = async () => {

    setIsLoadingData(true);

    try {
      const data = await getSocialNetworks(userId);
      setSocialList(data.SocialNetworks);
    } catch (error) {
      console.error("Error cargando redes sociales", error);
    } finally {
      setIsLoadingData(false);
    }

  }

  useEffect(() => {

    if (!userId) return;

    getData();

  }, [userId]);

  const addOrUpdateLocal = () => {
    if (!formData.social_network || !formData.link_social_network) return;

    if (editingId) {
      setSocialList(list =>
        list.map(i => i.id === editingId ? { ...i, ...formData } : i)
      );
      setEditingId(null);
    } else {
      setSocialList(list => [...list, { ...formData, id: Date.now() }]);
    }

    setFormData({ social_network: "", link_social_network: "" });
  };

  const saveAll = async (item, password) => {
    setIsSubmitting(true);
    try {
        const r = await AddSocialNetworks(item.social_network, item.link_social_network, password)
        await HandleUpdateNameResponse(r);
    } catch (error) {
      console.error("Error al guardar redes sociales:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const saveEdit = async (item, password) => {
    setIsSubmitting(true);
    try {
      const r = await UpdateSocialNetworks(
        item.id,
        item.social_network,
        item.link_social_network,
        password
      );
      HandleUpdateNameResponse(r);
    } finally {
      setIsSubmitting(false);
    }
  };

  const deleteSN = async (id, password) => {

    setIsSubmitting(true);

    try {
      const r = await DeleteSocialNetworks(id, password);
      HandleUpdateNameResponse(r);
    } finally {
      setIsSubmitting(false);
    }

  }

  return {
    socialList,
    formData,
    editingId,
    isLoadingData,
    isSubmitting,
    setFormData,
    setEditingId,
    setSocialList,
    addOrUpdateLocal,
    saveAll,
    saveEdit,
    deleteSN,
    getData
  };
}
