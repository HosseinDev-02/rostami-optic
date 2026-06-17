export const loggedInUser = () => {
    const userInfo = {
        id: 1,
        username: 'Admin1234'
    }
    localStorage.setItem('user', JSON.stringify(userInfo))
}

export const userLogoutHandler = () => {
    localStorage.removeItem("user");
}

export const isUserLoggedIn = () => {
    const localStorageValue = localStorage.getItem('user');
    if(localStorageValue) {
        return true;
    }else {
        return false;
    }
}