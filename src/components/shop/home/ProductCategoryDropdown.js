import React, { Fragment, useContext, useState, useEffect } from "react";
import { useHistory } from "react-router-dom";
import { HomeContext } from "./index";
import { getAllCategory } from "../../admin/categories/FetchApi";
import { getAllProduct, filterProducts } from "../../admin/products/FetchApi";
import "./style.css";

const apiURL = process.env.REACT_APP_API_URL;

const CategoryList = () => {
  const history = useHistory();
  const { data } = useContext(HomeContext);
  const [categories, setCategories] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      let responseData = await getAllCategory();
      if (responseData && responseData.Categories) {
        setCategories(responseData.Categories);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className={`${data.categoryListDropdown ? "" : "hidden"} my-4`}>
      <hr />
      <div className="py-1 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {categories && categories.length > 0 ? (
          categories.map((item, index) => {
            return (
              <Fragment key={index}>
                <div
                  onClick={(e) =>
                    history.push(`/products/category/${item._id}`)
                  }
                  className="col-span-1 m-2 flex flex-col items-center justify-center space-y-2 cursor-pointer"
                >
                  <img
                    src={`${apiURL}/uploads/categories/${item.cImage}`}
                    alt="pic"
                  />
                  <div className="font-medium">{item.cName}</div>
                </div>
              </Fragment>
            );
          })
        ) : (
          <div className="text-xl text-center my-4">No Category</div>
        )}
      </div>
    </div>
  );
};

const FilterSearch = () => {
  const { data, dispatch } = useContext(HomeContext);
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(1000);
  const [searchTitle, setSearchTitle] = useState("");
  const [searchDescription, setSearchDescription] = useState("");

  const applyFilters = async (min, max, title, desc) => {
    dispatch({ type: "loading", payload: true });
    try {
      setTimeout(async () => {
        let responseData = await filterProducts({
          minPrice: parseInt(min),
          maxPrice: parseInt(max),
          searchTitle: title,
          searchDescription: desc,
        });
        if (responseData && responseData.Products) {
          dispatch({ type: "setProducts", payload: responseData.Products });
        } else {
          dispatch({ type: "setProducts", payload: [] });
        }
        dispatch({ type: "loading", payload: false });
      }, 500);
    } catch (error) {
      console.log(error);
      dispatch({ type: "loading", payload: false });
    }
  };

  const priceHandle = (e, isPriceMin) => {
    const newMin = isPriceMin ? e.target.value : minPrice;
    const newMax = isPriceMin ? maxPrice : e.target.value;

    if (isPriceMin) {
      setMinPrice(e.target.value);
    } else {
      setMaxPrice(e.target.value);
    }

    applyFilters(newMin, newMax, searchTitle, searchDescription);
  };

  const searchTitleHandle = (e) => {
    const newTitle = e.target.value;
    setSearchTitle(newTitle);
    applyFilters(minPrice, maxPrice, newTitle, searchDescription);
  };

  const searchDescriptionHandle = (e) => {
    const newDesc = e.target.value;
    setSearchDescription(newDesc);
    applyFilters(minPrice, maxPrice, searchTitle, newDesc);
  };

  const closeFilterSearchBar = async () => {
    dispatch({ type: "loading", payload: true });
    try {
      let responseData = await getAllProduct();
      if (responseData && responseData.Products) {
        dispatch({ type: "setProducts", payload: responseData.Products });
      }
      dispatch({ type: "loading", payload: false });
    } catch (error) {
      console.log(error);
      dispatch({ type: "loading", payload: false });
    }

    dispatch({
      type: "filterSearchDropdown",
      payload: !data.filterSearchDropdown,
    });
    setMinPrice(0);
    setMaxPrice(1000);
    setSearchTitle("");
    setSearchDescription("");
  };

  return (
    <div className={`${data.filterSearchDropdown ? "" : "hidden"} my-4`}>
      <hr />
      <div className="w-full flex flex-col space-y-6">
        <div className="flex flex-col">
          <div className="font-medium py-2">Filter by price</div>
          <div className="flex flex-col space-y-3">
            <div className="flex flex-col">
              <label htmlFor="minPrice" className="text-sm font-medium mb-2">
                Minimum Price:{" "}
                <span className="font-semibold text-yellow-700">
                  ${minPrice}
                </span>
              </label>
              <input
                id="minPrice"
                value={minPrice}
                onChange={(e) => priceHandle(e, true)}
                className="px-4 text-base py-3 border border-gray-300 rounded focus:outline-none focus:border-yellow-700"
                type="number"
                min="0"
                max="1000"
                placeholder="Enter minimum price..."
              />
            </div>

            <div className="flex flex-col">
              <label htmlFor="maxPrice" className="text-sm font-medium mb-2">
                Maximum Price:{" "}
                <span className="font-semibold text-yellow-700">
                  ${maxPrice}
                </span>
              </label>
              <input
                id="maxPrice"
                value={maxPrice}
                onChange={(e) => priceHandle(e, false)}
                className="px-4 text-base py-3 border border-gray-300 rounded focus:outline-none focus:border-yellow-700"
                type="number"
                min="0"
                max="1000"
                placeholder="Enter maximum price..."
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col space-y-4">
          <div className="font-medium py-2">Search products</div>

          <div className="flex flex-col">
            <label className="text-sm font-medium mb-2">Search by title:</label>
            <input
              value={searchTitle}
              onChange={(e) => searchTitleHandle(e)}
              className="px-4 text-base py-3 border border-gray-300 rounded focus:outline-none focus:border-yellow-700"
              type="text"
              placeholder="Enter product title..."
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-medium mb-2">
              Search by description:
            </label>
            <input
              value={searchDescription}
              onChange={(e) => searchDescriptionHandle(e)}
              className="px-4 text-base py-3 border border-gray-300 rounded focus:outline-none focus:border-yellow-700"
              type="text"
              placeholder="Enter product description..."
            />
          </div>
        </div>

        <div className="flex justify-end">
          <div
            onClick={(e) => closeFilterSearchBar()}
            className="cursor-pointer"
          >
            <svg
              className="w-8 h-8 text-gray-700 hover:bg-gray-200 rounded-full p-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

const ProductCategoryDropdown = (props) => {
  return (
    <Fragment>
      <CategoryList />
      <FilterSearch />
    </Fragment>
  );
};

export default ProductCategoryDropdown;
