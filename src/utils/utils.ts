
export const getTypeLabel = (val: string,options:{label:string,value:string}[]) => {
    const found = options.find((opt) => opt.value === val);
    return found ? found.label : "";
  };