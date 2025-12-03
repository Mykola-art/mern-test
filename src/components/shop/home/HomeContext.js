export const homeState = {
  categoryListDropdown: false,
  filterSearchDropdown: false,
  products: null,
  loading: false,
  sliderImages: [],
};

export const homeReducer = (state, action) => {
  switch (action.type) {
    case "categoryListDropdown":
      return {
        ...state,
        categoryListDropdown: action.payload,
        filterSearchDropdown: false,
      };
    case "filterSearchDropdown":
      return {
        ...state,
        categoryListDropdown: false,
        filterSearchDropdown: action.payload,
      };
    case "setProducts":
      return {
        ...state,
        products: action.payload,
      };
    case "searchHandleInReducer":
      return {
        ...state,
        products:
          action.productArray &&
          action.productArray.filter((item) => {
            const titleMatch =
              item.pName
                .toUpperCase()
                .indexOf(action.titlePayload.toUpperCase()) !== -1;
            const descriptionMatch =
              item.pDescription
                .toUpperCase()
                .indexOf(action.descriptionPayload.toUpperCase()) !== -1;

            if (
              action.titlePayload === "" &&
              action.descriptionPayload === ""
            ) {
              return item;
            }

            if (
              action.titlePayload !== "" &&
              action.descriptionPayload === ""
            ) {
              return titleMatch ? item : null;
            }

            if (
              action.titlePayload === "" &&
              action.descriptionPayload !== ""
            ) {
              return descriptionMatch ? item : null;
            }

            return titleMatch && descriptionMatch ? item : null;
          }),
      };
    case "loading":
      return {
        ...state,
        loading: action.payload,
      };
    case "sliderImages":
      return {
        ...state,
        sliderImages: action.payload,
      };
    default:
      return state;
  }
};
