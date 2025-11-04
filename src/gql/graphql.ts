export type Maybe<T> = T | null;
export type InputMaybe<T> = Maybe<T>;
export type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
export type MakeOptional<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]?: Maybe<T[SubKey]> };
export type MakeMaybe<T, K extends keyof T> = Omit<T, K> & { [SubKey in K]: Maybe<T[SubKey]> };
export type MakeEmpty<T extends { [key: string]: unknown }, K extends keyof T> = { [_ in K]?: never };
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
/** All built-in and custom scalars, mapped to their actual values */
export type Scalars = {
  ID: { input: string; output: string; }
  String: { input: string; output: string; }
  Boolean: { input: boolean; output: boolean; }
  Int: { input: number; output: number; }
  Float: { input: number; output: number; }
  DateTime: { input: any; output: any; }
};

export type Auth = {
  token: Scalars['String']['output'];
  user: User;
};

export type CreateUserInput = {
  email: Scalars['String']['input'];
  name: Scalars['String']['input'];
  password: Scalars['String']['input'];
  telephones: Array<TelephoneInput>;
};

export type Mutation = {
  signIn: Auth;
  /** Cria um novo usuário na base de dados. */
  signUp: User;
};


export type MutationSignInArgs = {
  signInData: SignInInput;
};


export type MutationSignUpArgs = {
  createUserData: CreateUserInput;
};

export type Query = {
  /** Busca o usuário logado via JWT. */
  getUser: User;
  healthCheck: Scalars['String']['output'];
  /** Lista e pesquisa usuários por nome. */
  listUsers: Array<User>;
};


export type QueryListUsersArgs = {
  name?: InputMaybe<Scalars['String']['input']>;
};

export type SignInInput = {
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
};

export type Telephone = {
  area_code: Scalars['String']['output'];
  number: Scalars['String']['output'];
};

export type TelephoneInput = {
  area_code: Scalars['Int']['input'];
  number: Scalars['Int']['input'];
};

export type User = {
  created_at: Scalars['DateTime']['output'];
  email: Scalars['String']['output'];
  id: Scalars['ID']['output'];
  modified_at: Scalars['DateTime']['output'];
  name: Scalars['String']['output'];
  telephones: Array<Telephone>;
};

export type SignInMutationVariables = Exact<{
  email: Scalars['String']['input'];
  password: Scalars['String']['input'];
}>;


export type SignInMutation = { signIn: { token: string, user: { id: string, name: string, email: string, telephones: Array<{ number: string, area_code: string }> } } };

export type SignUpMutationVariables = Exact<{
  data: CreateUserInput;
}>;


export type SignUpMutation = { signUp: { id: string, email: string, created_at: any, modified_at: any } };
