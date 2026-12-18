import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type ModalType = "login" | "register" | "succes";
type AlertMessageType = boolean;

type TodosState = {
  modal: {
    open: boolean;
    typeModal: ModalType;
  };
  alertMessege: AlertMessageType;
};

const initialState: TodosState = {
  modal: {
    open: false,
    typeModal: "login",
  },
  alertMessege: false,
};

const projectSlice = createSlice({
  name: "store",
  initialState,
  reducers: {
    isOpenModal(state, action: PayloadAction<boolean>) {
      state.modal.open = action.payload;
    },
    changeModal(state, action: PayloadAction<ModalType>) {
      state.modal.typeModal = action.payload;
    },
    changeAlertMessage(state, action: PayloadAction<AlertMessageType>) {
      state.alertMessege = action.payload;
    },
  },
});

export const { isOpenModal, changeModal, changeAlertMessage } =
  projectSlice.actions;

export default projectSlice.reducer;
