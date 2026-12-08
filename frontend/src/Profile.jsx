import { useContext } from "react"
import { UserContext } from "./UserContext";
function Profile() {
    const user = useContext(UserContext)
    return (
        <div>
            <h2>Hello:{user.name}</h2>
            <p>Role:{user.role}</p>

        </div>
    )
}
export default Profile;