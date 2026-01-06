import { useState, useRef, useEffect } from 'react';
import { FaTimes, FaChevronDown } from 'react-icons/fa';
import { Button } from 'react-bootstrap';
import toast from 'react-hot-toast';
import '../styles/ProfileConfig.css';
import { GetCategories } from '../services/CategoriesGet';
import { addCategory } from '../services/CategoriesAdd';
import { getJournalistCategories } from '../services/JournalistCategoriesGet';
import { deleteCategory } from '../services/CategoriesDelete';

export default function CategoryDropdown() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [categories, setCategories] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingCategories, setIsLoadingCategories] = useState(true);

  const wrapperRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (!isOpen) return;

      if (
        wrapperRef.current &&
        !wrapperRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    }

    const fetchCategories = async () => {
      try {
        const data = await GetCategories();
        setCategories(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('Error al obtener categorías', error);
      }
    };

    const fetchJournalistCategories = async () => {
      try {
        const journalistId = localStorage.getItem('id');

        if (!journalistId) {
          setIsLoadingCategories(false);
          return;
        }

        const assignedCategories = await getJournalistCategories(journalistId);
        setSelected(Array.isArray(assignedCategories) ? assignedCategories : []);
      } catch (error) {
        toast.error('No se pudieron cargar tus categorías asignadas');
      } finally {
        setIsLoadingCategories(false);
      }
    };

    document.addEventListener('click', handleClickOutside);
    fetchCategories();
    fetchJournalistCategories();

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [isOpen]);

  const toggleSelect = (category) => {
    setSelected((prev) => {
      const exists = prev.find((item) => item.category_id === category.category_id);
      return exists
        ? prev.filter((item) => item.category_id !== category.category_id)
        : [...prev, category];
    });

    setSearchTerm('');
    inputRef.current?.focus();
  };

  const removeTag = async (idToRemove) => {
    // Optimistic update
    const previousSelected = [...selected];
    setSelected((prev) =>
      prev.filter((item) => item.category_id !== idToRemove)
    );

    const loadingToast = toast.loading('Eliminando categoría...');

    try {
      await deleteCategory(idToRemove);
      toast.dismiss(loadingToast);
      toast.success('Categoría eliminada');
    } catch (error) {
      console.error('Error al eliminar categoría:', error);
      toast.dismiss(loadingToast);
      toast.error('Error al eliminar la categoría');
      // Revert optimization on error
      setSelected(previousSelected);
    }
  };

  const filteredOptions = categories.filter((cat) =>
    cat.category
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase())
  );

  return (
    <div className="d-flex gap-2 align-items-start w-100">
      <div
        className="pconfig-multiselect-wrapper flex-grow-1"
        ref={wrapperRef}
      >
        <div
          className={`pconfig-input-trigger ${isOpen ? 'is-open' : ''
            }`}
          onClick={() => {
            setIsOpen(true);
            inputRef.current?.focus();
          }}
        >
          {selected.map((cat) => (
            <div key={cat.category_id} className="pconfig-tag">
              {cat.category}
              <span
                className="pconfig-tag-remove"
                onClick={(e) => {
                  e.stopPropagation();
                  removeTag(cat.category_id);
                }}
              >
                <FaTimes size={10} />
              </span>
            </div>
          ))}

          <input
            ref={inputRef}
            type="text"
            className="pconfig-input-ghost"
            placeholder={
              isLoadingCategories
                ? 'Cargando...'
                : selected.length === 0
                  ? 'Seleccionar...'
                  : ''
            }
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              if (!isOpen) setIsOpen(true);
            }}
            onKeyDown={(e) => {
              if (
                e.key === 'Backspace' &&
                searchTerm === '' &&
                selected.length > 0
              ) {
                removeTag(
                  selected[selected.length - 1].category_id
                );
              }
              if (e.key === 'Escape') setIsOpen(false);
            }}
            disabled={isLoadingCategories}
          />

          <FaChevronDown className="pconfig-chevron" />
        </div>

        {isOpen && (
          <div className="pconfig-dropdown-menu">
            <select
              multiple
              className="pconfig-native-select"
              size={
                filteredOptions.length > 0
                  ? Math.min(
                    Math.max(filteredOptions.length, 3),
                    8
                  )
                  : 3
              }
              value={selected.map((s) => String(s.category_id))}
              onChange={() => { }}
            >
              {filteredOptions.length > 0 ? (
                filteredOptions.map((cat) => (
                  <option
                    key={cat.category_id}
                    value={cat.category_id}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      toggleSelect(cat);
                    }}
                  >
                    {cat.category}
                  </option>
                ))
              ) : (
                <option
                  disabled
                  style={{
                    fontStyle: 'italic',
                    opacity: 0.5,
                    padding: '10px',
                  }}
                >
                  No hay resultados
                </option>
              )}
            </select>

            <div className="pconfig-dropdown-footer">
              {selected.length} seleccionados
            </div>
          </div>
        )}
      </div>

      <Button
        variant="primary"
        style={{
          height: '50px',
          borderRadius: '12px',
          padding: '0 25px',
          fontWeight: 'bold',
        }}
        onClick={async () => {
          if (selected.length === 0) {
            toast.error('Por favor selecciona al menos una categoría');
            return;
          }

          setIsSubmitting(true);
          const loadingToast = toast.loading('Guardando categorías...');

          try {
            const categoryIds = selected.map((s) => s.category_id);
            let successCount = 0;
            let errorCount = 0;

            for (const categoryId of categoryIds) {
              try {
                await addCategory(categoryId);
                successCount++;
              } catch (error) {
                errorCount++;
              }
            }

            toast.dismiss(loadingToast);

            if (errorCount === 0) {
              toast.success(`✅ ${successCount} categoría(s) guardada(s) exitosamente`, {
                duration: 4000,
              });
            } else if (successCount === 0) {
              toast.error('❌ Error al guardar todas las categorías');
            } else {
              toast(`⚠️ ${successCount} categoría(s) guardada(s), ${errorCount} fallaron`, {
                icon: '⚠️',
                duration: 5000,
              });
            }
          } catch (error) {
            toast.error(
              `Error al guardar categorías: ${error.message || 'Error desconocido'}`
            );
          } finally {
            setIsSubmitting(false);
          }
        }}
        disabled={isSubmitting}
      >
        {isSubmitting ? 'Enviando...' : 'Enviar'}
      </Button>
    </div>
  );
}
