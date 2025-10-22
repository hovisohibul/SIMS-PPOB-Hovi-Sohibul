import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";

// slice
import loadingSlice from "@/store/loadingSlice";
import serviceSlice from "@/store/serviceSlice";

const rootReducer = combineReducers({
  loadingSlice,
  serviceSlice,
});

const persistConfig = {
  key: "root",
  storage,
  whiteList: ["serviceSlice"],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

const persistor = persistStore(store);

export { store, persistor };

export type IRootState = ReturnType<typeof rootReducer>;
