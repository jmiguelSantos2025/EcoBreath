import { auth, firestore } from '../../firebaseConfig';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut, updateProfile } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { clearLocalSession } from './localAuth';


export const signUp = async(email:string,password:string,username:string)=>{
    try{
        const userCredential = await createUserWithEmailAndPassword(auth,email,password);   
        const user = userCredential.user;
        await updateProfile(user, {
        displayName: username,});
        await setDoc(doc(firestore, "usuarios",user.uid),{
        username: username,
        email:user.email,
        data_criacao: new Date().toISOString(),
        });

        return {sucess:true, message:"Usuários cadastrados!" ,user: userCredential.user};

    }catch(error:any){
        return{sucess:false,error: error.mensagem||error.code};

    }

}
export const signIn = async(email:string,password:string)=>{
    try{
        const userCredential = await signInWithEmailAndPassword(auth,email,password);
        return {sucess:true, message:"Login acessado com sucesso!" ,user: userCredential.user};

    }catch(error:any){
        return{sucess:false,message: error.message};

    }

}
export const logOut = async()=>{
    try{
        await clearLocalSession();
        await signOut(auth);
        return {sucess:true, message: "Logout realizado com sucesso!"};
    }catch(error:any){
        await clearLocalSession();
        return{sucess:false,message: error.message};

    }

}