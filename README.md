# 🌳 Composite Pattern — Revision Guide

This document is a **quick revision guide** for the **Composite Design Pattern**, written to help you re‑understand the idea fast when you come back later.

---

## 🎯 What problem does Composite solve?

Composite solves the problem of **treating individual objects and groups of objects uniformly** when your data naturally forms a **tree structure**.

Without Composite, client code usually ends up with:

* `if / else` checks
* `instanceof`
* duplicated logic for single vs group

Composite removes this branching by enforcing a **single abstraction**.

---

## 🧠 Core Idea (the one sentence to remember)

> **Composite lets you treat a single object and a composition of objects exactly the same way.**

Even shorter:

> **Leaf and group share the same interface.**

If the client does not care whether it’s a leaf or a group, Composite is working.

---

## 🌳 Tree mental model

Composite models a **tree**:

* **Leaf** → individual object
* **Composite** → object that contains children

Both:

* Implement the **same interface**
* Can be nested recursively

From the client’s point of view, **everything is a node**.

---

## 🧩 Structure of Composite

### 1️⃣ Component (Abstraction)

* Defines the **common interface**
* Known by the client
* Represents both leaf and composite

Example:

* `Ability`
* `Employee`
* `UIElement`

---

### 2️⃣ Leaf

* Implements the component
* Represents **atomic behavior**
* Has **no children**

Examples:

* Damage ability
* Developer
* Button

---

### 3️⃣ Composite

* Implements the same component
* Contains **a collection of components**
* Delegates work to its children

Examples:

* Combo ability
* Manager
* Panel / Container

---

## 🔄 Correct call flow

Client → Component Interface → Leaf **or** Composite

If composite:

* Calls the same method on its children
* Propagates arguments down the tree

The client never branches on type.

---

## 🎮 Game Ability Example (mental model)

* **Ability** = component
* **Damage / Heal** = leaf
* **ComboAbility** = composite

The engine:

* Calls `execute(target)`
* Does not know if it’s a single ability or a combo

This uniform execution is the whole point of Composite.

---

## ❌ Common mistakes

* Using `instanceof` in client code
* Changing method signatures in the composite
* Making the composite API different from the leaf
* Using `slice` instead of `splice` (classic bug)
* Treating Composite as “just an array wrapper”

If the client needs to ask *what* it is, Composite failed.

---

## ✅ When to use Composite

Use Composite when:

* Your data is **hierarchical** (tree‑like)
* You need **recursive behavior**
* You want to remove conditional logic
* Leaf and composite share meaningful behavior
* Uniform treatment simplifies the system

Typical real‑world cases:

* File systems
* UI trees (DOM, React children)
* Game abilities / skills
* Menus and submenus
* Organization hierarchies

---

## 🚫 When NOT to use Composite

Do NOT use Composite when:

* Data is flat
* There is no recursion
* Leaf and composite behave very differently
* A simple loop is clearer
* State sharing would cause bugs
* Performance‑critical hot paths need simplicity

Composite is **not** a default choice — it’s a precision tool.

---

## 🧠 Design signals (quick smell test)

Composite is a good fit if:

* You frequently think “this should work the same for one or many”
* You want to add new node types without changing the engine
* Your client code becomes simpler after adding the pattern

Composite is a bad fit if:

* Abstractions feel forced
* You add it “just in case”
* You keep explaining it to teammates

---

## 🏁 One sentence to remember forever

> **If the client can’t tell whether it’s dealing with a leaf or a group, Composite is correct.**

---

Happy revising 🌱
