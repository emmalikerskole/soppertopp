import { beforeEach, expect, test } from "vitest";
import { FungiCardProps } from "./src/components/fungiList/FungiListCard.tsx";
import { FungiList } from "";


const setFungiObject = (fungi: FungiObject) => {
  return fungi;
}

const setFungiListObject = (fungi: FungiObject[]) => {
  return fungi;
}

const setFungiListVisible = () => {
  return false;
}

let displayedFungiList: FungiObject[] = []:

beforeEach(() => {
  displayedFungiList = [
    {
      
    }
  ]
})




