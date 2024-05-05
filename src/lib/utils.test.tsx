import { describe, expect, it } from "vitest"

import {
  cn,
  getHost,
  initPiePlot,
  initStackBarPlot,
  initBarPlot
} from "./utils" // Replace 'your-file-name' with the correct path

describe("cn function", () => {
  it("should merge class names correctly", () => {
    const result = cn("class1", "class2", { "class3": true, "class4": false })
    expect(result).toBe("class1 class2 class3")
  })

  // Add more test cases as needed
})

describe("getHost function", () => {
  it("should return baseURL with trailing slash when baseURL is provided", () => {
    const baseURL = "subdomain.domain.com"
    const result = getHost(baseURL)
    expect(result).toBe(`${window.location.origin}/subdomain.domain.com`)
  })

  it("should return baseURL as is when it already has a trailing slash", () => {
    const baseURL = "subdomain.domain.com/"
    const result = getHost(baseURL)
    expect(result).toBe(`${window.location.origin}/subdomain.domain.com/`)
  })

  it("should return window.location.origin when baseURL is not provided", () => {
    const result = getHost()
    expect(result).toBe(`${window.location.origin}/`)
  })

  // Add more test cases as needed
})

// Note: Since these init functions are mainly dealing with D3 rendering, it's quite challenging to create comprehensive unit tests for them.
// However, we can provide basic tests to ensure the functions don't throw errors.

// describe("initPiePlot function", () => {
//   it("should not throw errors with valid input", () => {
//     const svgId = "#svg-container"
//     const rows = [{ name: "A", value: 10 }, { name: "B", value: 20 }]
//     expect(() => initPiePlot(svgId, rows)).not.toThrow()
//   })

//   // Add more test cases as needed
// })

// describe("initStackBarPlot function", () => {
//   it("should not throw errors with valid input", () => {
//     const svgId = "#svg-container"
//     const divWrapperId = "#div-wrapper"
//     const data = [{ group: "Group 1", key1: 10, key2: 20 }, { group: "Group 2", key1: 20, key2: 30 }]
//     expect(() => initStackBarPlot(svgId, divWrapperId, data)).not.toThrow()
//   })

//   // Add more test cases as needed
// })

// describe("initBarPlot function", () => {
//   it("should not throw errors with valid input", () => {
//     const svgId = "#svg-container"
//     const divWrapperId = "#div-wrapper"
//     const data = [{ group: "Group 1", key1: 10, key2: 20 }, { group: "Group 2", key1: 20, key2: 30 }]
//     expect(() => initBarPlot(svgId, divWrapperId, data)).not.toThrow()
//   })

//   // Add more test cases as needed
// })