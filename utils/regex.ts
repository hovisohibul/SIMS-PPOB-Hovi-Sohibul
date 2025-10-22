const URL =
  /^(https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)?)?(\/[-a-zA-Z0-9@:%._\+~#=]*)?$/;
export const INPUT = /^[a-zA-Z0-9!@#$%^&*()\-=+_:;"'.,:; &]+$/;
export const NUMBER = /^[0-9-] +$/;

export const regexAlphabets = {
  regex: /^(?!\s+$)[a-zA-Z\s]+$/,
  msg: "Isi harus berupa alfabet",
};

export const regexAlphanumeric = {
  regex:
    /^(?!\s+$)[\u0600-\u06FF\u0660-\u0669\uFDF0-\uFDFDa-zA-Z0-9\s.,\-\/|()!?:&@%*+<>"'=`{}#\\_؛،ـ]+$/,
  msg: "Isi hanya diperbolehkan alphanumeric, dan simbol .,-/|()!?:&@%*+<>\"'=`#\\",
};

export const regexAlphanumericIcon = {
  regex:
    /^(?!\s+$)[\u0600-\u06FF\u0660-\u0669\uFDF0-\uFDFDa-zA-Z0-9\s.,\-\/|()!?:&@%*+<>"'=`{}#\\_؛،ـ\p{Emoji}\p{S}]+$/u,
  msg: "Isi hanya diperbolehkan alphanumeric, icon dan simbol .,-/|()!?:&@%*+<>\"'=`#\\",
};

export const regexAlphabetNumber = {
  regex: /^[0-9a-zA-Z]+$/,
  msg: "Isi hanya diperbolehkan huruf dan angka.",
};

export const regexNumeric = {
  regex: /^[0-9]+$/,
  msg: "Isi tidak valid",
};

export const regexDescription = {
  // regex: /^(?!.*(?:<html|<head|<title|<meta|<link|<style|<script|<noscript|<base|<body|<article|<section|<nav|<aside|<header|<footer|<address|<main|<dl|<dt|<dd|<figcaption|<div|<small|<cite|<dfn|<abbr|<data|<time|<var|<samp|<kbd|<sub|<sup|<mark|<ruby|<rt|<rp|<bdi|<bdo|<wbr|<ins|<del|<iframe|<embed|<object|<param|<video|<audio|<source|<track|<canvas|<map|<area|<svg|<math|<caption|<colgroup|<col|<form|<fieldset|<legend|<label|<input|<button|<select|<datalist|<optgroup|<option|<textarea|<keygen|<output|<progress|<meter|<details|<summary|<menu|<menuitem|<dialog|<template|<slot|<shadow|<s\s*|<s>|<u\s*|<u>|<q\s*|<q>))[\s\S]*$/,
  regex:
    /<html|<head|<title|<meta|<link|<style|<script|<noscript|<base|<body|<article|<section|<nav|<aside|<header|<footer|<address|<main|<dl|<dt|<dd|<figcaption|<div|<small|<cite|<dfn|<abbr|<data|<time|<var|<samp|<kbd|<sub|<sup|<mark|<ruby|<rt|<rp|<bdi|<bdo|<wbr|<ins|<del|<iframe|<embed|<object|<param|<video|<audio|<source|<track|<canvas|<map|<area|<svg|<math|<caption|<colgroup|<col|<form|<fieldset|<legend|<label|<input|<button|<select|<datalist|<optgroup|<option|<textarea|<keygen|<output|<progress|<meter|<details|<summary|<menu|<menuitem|<dialog|<template|<slot|<shadow|<marquee|<q |<q>|<vmlframe|<xss|<x>|<x |<\/html|<\/head|<\/title|<\/meta|<\/link|<\/style|<\/script|<\/noscript|<\/base|<\/body|<\/article|<\/section|<\/nav|<\/aside|<\/header|<\/footer|<\/address|<\/main|<\/dl|<\/dt|<\/dd|<\/figcaption|<\/div|<\/small|<\/cite|<\/dfn|<\/abbr|<\/data|<\/time|<\/var|<\/samp|<\/kbd|<\/sub|<\/sup|<\/mark|<\/ruby|<\/rt|<\/rp|<\/bdi|<\/bdo|<\/wbr|<\/ins|<\/del|<\/iframe|<\/embed|<\/object|<\/param|<\/video|<\/audio|<\/source|<\/track|<\/canvas|<\/map|<\/area|<\/svg|<\/math|<\/caption|<\/colgroup|<\/col|<\/form|<\/fieldset|<\/legend|<\/label|<\/input|<\/button|<\/select|<\/datalist|<\/optgroup|<\/option|<\/textarea|<\/keygen|<\/output|<\/progress|<\/meter|<\/details|<\/summary|<\/menu|<\/menuitem|<\/dialog|<\/template|<\/slot|<\/shadow|<\/marquee|<\/q>|<\/q>|<\/vmlframe|<\/xss|<\/x>|<\/x|<\/foof>|<\/foo|<foof|<foo|<;html|<;head|<;title|<;meta|<;link|<;style|<;script|<;noscript|<;base|<;body|<;article|<;section|<;nav|<;aside|<;header|<;footer|<;address|<;main|<;dl|<;dt|<;dd|<;figcaption|<;div|<;small|<;cite|<;dfn|<;abbr|<;data|<;time|<;var|<;samp|<;kbd|<;sub|<;sup|<;mark|<;ruby|<;rt|<;rp|<;bdi|<;bdo|<;wbr|<;ins|<;del|<;iframe|<;embed|<;object|<;param|<;video|<;audio|<;source|<;track|<;canvas|<;map|<;area|<;svg|<;math|<;caption|<;colgroup|<;col|<;form|<;fieldset|<;legend|<;label|<;input|<;button|<;select|<;datalist|<;optgroup|<;option|<;textarea|<;keygen|<;output|<;progress|<;meter|<;details|<;summary|<;menu|<;menuitem|<;dialog|<;template|<;slot|<;shadow|<;marquee|<;s|<;s>|<;u|<;u>|<;q|<;q>|<;vmlframe|<;xss|<;x>|<;x|&lt;html|&lt;head|&lt;title|&lt;meta|&lt;link|&lt;style|&lt;script|&lt;noscript|&lt;base|&lt;body|&lt;article|&lt;section|&lt;nav|&lt;aside|&lt;header|&lt;footer|&lt;address|&lt;main|&lt;dl|&lt;dt|&lt;dd|&lt;figcaption|&lt;div|&lt;small|&lt;cite|&lt;dfn|&lt;abbr|&lt;data|&lt;time|&lt;var|&lt;samp|&lt;kbd|&lt;sub|&lt;sup|&lt;mark|&lt;ruby|&lt;rt|&lt;rp|&lt;bdi|&lt;bdo|&lt;wbr|&lt;ins|&lt;del|&lt;iframe|&lt;embed|&lt;object|&lt;param|&lt;video|&lt;audio|&lt;source|&lt;track|&lt;canvas|&lt;map|&lt;area|&lt;svg|&lt;math|&lt;caption|&lt;colgroup|&lt;col|&lt;form|&lt;fieldset|&lt;legend|&lt;label|&lt;input|&lt;button|&lt;select|&lt;datalist|&lt;optgroup|&lt;option|&lt;textarea|&lt;keygen|&lt;output|&lt;progress|&lt;meter|&lt;details|&lt;summary|&lt;menu|&lt;menuitem|&lt;dialog|&lt;template|&lt;slot|&lt;shadow|&lt;marquee|&lt;q|&lt;q>|&lt;vmlframe|&lt;xss|&lt;x>|&lt;x/,
  msg: "Isi tidak valid",
};

export const regexLinkYoutube = {
  regex:
    /^(https?:\/\/)?(www\.)?(youtube\.com|youtu\.be)\/(watch\?v=[\w-]+|embed\/[\w-]+)(\S*)$/,
  msg: "Link Youtube tidak valid",
};

export const regexLinkUrl = {
  regex:
    /^$|https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/,
  msg: "Link url tidak valid", // memperbolehkan value kosong
};

export const regexEmail = {
  regex: /^([a-zA-Z0-9_\-\.]+)@([a-zA-Z0-9_\-\.]+)\.([a-zA-Z]{2,5})$/,
  msg: "Email tidak valid",
};

export const regexPhone = {
  regex: /^(\+)?[\d\s\-()]{8,20}$/,
  msg: "Format nomor telepon tidak valid",
};
