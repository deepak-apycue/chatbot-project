import { gql } from '@apollo/client';

export const SIGNUP_MUTATION = gql`
  mutation Signup($data: SignupInput!) {
    signup(data: $data) {
      message
    }
  }
`;

export const SIGNIN_MUTATION = gql`
  mutation Signin($data: SigninInput!) {
    signin(data: $data) {
      username
      token
    }
  }
`;

export const GET_USERS_QUERY = gql`
  query GetUsers {
    users {
      id
      username
      email
      createdAt
    }
  }
`;


export const CREATE_CHAT_MUTATION = gql`
  mutation CreateChat($data: CreateChatInput!) {
    createChat(data: $data) {
      id
      userId
      title
    }
  }
`;

export const GET_ALL_USER_CHAT = gql`
query AllChats($userId: Int!) {
  allChats(userId: $userId) {
    id
    title
    userId
  }
}`

export const GET_USER_DOCUMENTS = gql`
query UserDocuments($userId: Int!) {
  userDocuments(userId: $userId) {
    id
    content
    userId
  }
}
`;
