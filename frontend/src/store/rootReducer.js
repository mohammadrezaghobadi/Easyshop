import homeReducer from "./reducers/homeReducer";
import authReducer from './reducers/authReducer';
import cardReducer from "./reducers/cardReducer";
import orderReducer from "./reducers/orderReducer";
import dashboardReducer from "./reducers/dashboardReducer";
import chatReducer from "./reducers/chatReducer";

const rootReducer = {
    home : homeReducer.reducer,
    auth : authReducer.reducer,
    card: cardReducer.reducer,
    order: orderReducer.reducer,
    dashboard: dashboardReducer.reducer,
    chat: chatReducer.reducer
}

export default rootReducer