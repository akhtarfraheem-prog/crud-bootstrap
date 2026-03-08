import React from 'react';
import PropTypes from 'prop-types';
import ItemCard from './ItemCard';
import { Spinner, EmptyState } from './common';

/**
 * ItemList Component
 * Displays a list of items in a grid layout
 */
const ItemList = ({ items, onEdit, onDelete, loading }) => {
  if (loading) {
    return <Spinner message="Loading items..." />;
  }

  if (items.length === 0) {
    return (
      <EmptyState 
        title="No items yet"
        message="Add your first item using the form on the left"
      />
    );
  }

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5 className="mb-0">Items List</h5>
        <span className="badge bg-primary">{items.length} {items.length === 1 ? 'item' : 'items'}</span>
      </div>
      <div className="row row-cols-1 row-cols-md-2 g-4">
        {items.map(item => (
          <div key={item._id} className="col">
            <ItemCard 
              item={item} 
              onEdit={onEdit} 
              onDelete={onDelete} 
            />
          </div>
        ))}
      </div>
    </div>
  );
};

ItemList.propTypes = {
  items: PropTypes.array.isRequired,
  onEdit: PropTypes.func.isRequired,
  onDelete: PropTypes.func.isRequired,
  loading: PropTypes.bool,
};

ItemList.defaultProps = {
  loading: false,
};

export default ItemList;
