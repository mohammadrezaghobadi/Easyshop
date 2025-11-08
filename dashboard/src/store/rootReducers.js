import { authReducer } from "./Reducers/authReducer";
import { categoryReducer } from "./Reducers/categoryReducer";
import chatReducer from "./Reducers/chatReducer";
import OrderReducer from "./Reducers/OrderReducer";
import { productReducer } from './Reducers/productReducer';
import sellerReducer from "./Reducers/sellerReducer";

const rootReducer = {
    auth: authReducer.reducer,
    category : categoryReducer.reducer,
    product: productReducer.reducer,
    seller: sellerReducer.reducer,
    chat : chatReducer.reducer,
    order: OrderReducer.reducer
}

export default rootReducer;