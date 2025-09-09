import React, { useEffect, useState} from "react"
import {ScrollView, Button} from 'react-native'
import { db } from "../database/firebase";
import { collection, addDoc, onSnapshot, orderBy, query } from "firebase/firestore";
import {ListItem, Avatar} from "react-native-elements";

const UsersList =  (props) => {

    const[users, setUsers] = useState([])

    useEffect(() => {
        //Se ordena
        const q = query(collection(db, "users"), orderBy("createdAt", "desc")); 

        const unsubscribe = onSnapshot(q, (querySnapshot) => {
            const usersList = [];
            querySnapshot.forEach((doc) => {
                usersList.push({ id: doc.id, ...doc.data() });
            });
            setUsers(usersList);
        });
        return () => unsubscribe();
    }, []);

    return(
        <ScrollView>
            <Button
            title="Crear Usuario" 
            onPress={() => props.navigation.navigate("CreateUserScreen")}/>
            
            {users.map((user) => (
                <ListItem key={user.id} bottomDivider onPress={() => {
                    props.navigation.navigate('UserDetailScreen', {
                        userId: user.id
                    })
                }}>
                <ListItem.Chevron/>
                <Avatar source={{uri: 'https://static.vecteezy.com/system/resources/previews/009/292/244/non_2x/default-avatar-icon-of-social-media-user-vector.jpg'}}
                rounded/>
                <ListItem.Content>
                    <ListItem.Title>{user.name}</ListItem.Title>
                    <ListItem.Subtitle>{user.monto}</ListItem.Subtitle>
                </ListItem.Content>    
                </ListItem>
            ))}
        </ScrollView>
    )
}

export default UsersList
