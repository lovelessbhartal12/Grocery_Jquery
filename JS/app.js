var items = groceryItems;
var editId = null;
function render() {
  var $app = $("#app");
  $app.empty();

  var itemToEdit = editId
    ? $.grep(items, function (item) {
        return item.id === editId;
      })[0]
    : null;

  var $itemsElement = createItems(items);
  var $formElement = createForm(editId, itemToEdit);
  $app.append($itemsElement);
  $app.append($formElement);
}

// Initialize App
$(document).ready(function () {
  render();
});

function removeItem(itemId) {
  items = $.grep(items, function (item) {
    return item.id !== itemId;
  });
  render();
  setTimeout(function () {
    alert("Item Deleted Successfully!");
  }, 0);
}

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function addItem(itemName) {
  var newItem = {
    name: itemName,
    completed: false,
    id: generateId(),
  };
  items.push(newItem);
  render();
  setTimeout(function () {
    alert("Item Added Successfully!");
  }, 0);
}

function updateItemName(newName) {
  items = $.map(items, function (item) {
    if (item.id === editId) {
      return $.extend({}, item, { name: newName });
    }
    return item;
  });
  editId = null;
  render();
  setTimeout(function () {
    alert("Item Updated Successfully!");
  }, 0);
}

function setEditId(itemId) {
  editId = itemId;
  render();

  setTimeout(function () {
    $(".form-input").focus();
  }, 0);
}
