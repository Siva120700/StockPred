import { gql } from "graphql-tag";

export const typeDefs = gql`
  type Stock {
    id: ID!
    symbol: String!
    name: String!
    sector: String!
    prices: [StockPrice!]!
  }

  type StockPrice {
    id: ID!
    date: String!
    open: Float!
    high: Float!
    low: Float!
    close: Float!
  }

  type Query {
    stocks: [Stock!]!
    stock(symbol: String!): Stock
    stockPrices(symbol: String!): [StockPrice!]!
  }
`;
