let calc = (a, b) => {
  return {
    tambah: a + b,
    kurang: a - b,
    bagi: a / b,
    kali: a * b,
  };
};

alert("tambah: ${calc(10, 5).tambah}");
alert(`kali: ${calc(10, 5).kali}`);
alert(`bagi: ${calc(10, 5).bagi}`);
alert(`kurang: ${calc(10, 5).kurang}`);