import SocialItem from "./SocialItem";
import { Spinner } from "react-bootstrap";

export default function SocialList({
  socialList,
  isLoading,
  editingId,
  onEdit,
  onDeleteLocal,
  onDelete,
  updateList
}) {
  if (isLoading) return <Spinner animation="border" />;

  if (!socialList.length) {
    return <small>No has agregado redes sociales.</small>;
  }

  return socialList.map(item => (
    <SocialItem
      key={item.id}
      item={item}
      disabled={!!editingId}
      onEdit={onEdit}
      onDeleteLocal={onDeleteLocal}
      onDelete={onDelete}
      updateList={updateList}
    />
  ));
}
