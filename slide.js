

const elementsArt = document.getElementsByTagName("article");
for (let i =0; i < elementsArt.length; i++)
{
	
	arrayValue = getImages(elementsArt[i].parentElement.getAttribute("slidefolder"));
	elementsArt[i].innerHTML = `<img src="${arrayValue[0]}" class="card-img-size-slide" />`;
};

let imgIndex = 0;

function previousImg(sliderElement) {
  imgIndex = sliderElement.parentElement.parentElement.getAttribute("imgIndex");
  containerValue = 	sliderElement.parentElement.parentElement.children[0];
  folderName = sliderElement.parentElement.parentElement.getAttribute("slidefolder");

  arrayValue = getImages(folderName);
  
  if (imgIndex > 0 && imgIndex < arrayValue.length) {
    imgIndex--;
  } else {
    imgIndex = arrayValue.length - 1;
  }
  containerValue.innerHTML = `<img src="${arrayValue[imgIndex]}" class="card-img-size-slide" />`;
  sliderElement.parentElement.parentElement.setAttribute("imgIndex", imgIndex);
}

function nextImg(sliderElement) {
  imgIndex = sliderElement.parentElement.parentElement.getAttribute("imgIndex");
  containerValue = 	sliderElement.parentElement.parentElement.children[0];
  folderName = sliderElement.parentElement.parentElement.getAttribute("slidefolder");
  
  arrayValue = getImages(folderName);
  
  if (imgIndex >= 0 && imgIndex < arrayValue.length - 1) {
    imgIndex++;
  } else {
    imgIndex = 0;
  }
  containerValue.innerHTML = `<img src="${arrayValue[imgIndex]}" class="card-img-size-slide" />`;
  sliderElement.parentElement.parentElement.setAttribute("imgIndex", imgIndex);
}

function getImages (folderName)
{
	switch (folderName) {
		case "slider-angora":
			return ([
						  "./Assets/Images/Angora_Rabbit/angora.jpg",
						  "./Assets/Images/Angora_Rabbit/angora_1.jpg",
						  "./Assets/Images/Angora_Rabbit/angora_2.jpg",
						  "./Assets/Images/Angora_Rabbit/angora_3.jpg",
						  "./Assets/Images/Angora_Rabbit/angora_4.jpg",
						  "./Assets/Images/Angora_Rabbit/angora_5.jpg"
						]);
		case "slider-german":
			return ([
						  "./Assets/Images/German_Sherpad/german.jpg",
						  "./Assets/Images/German_Sherpad/g_sherpard_1.jpg",
						  "./Assets/Images/German_Sherpad/g_sherpard_2.jpg",
						  "./Assets/Images/German_Sherpad/g_sherpard_3.jpg",
						  "./Assets/Images/German_Sherpad/g_sherpard_4.jpg",
						  "./Assets/Images/German_Sherpad/g_sherpard_5.jpg"
						]);
		case "slider-husky":
			return ([
						 "./Assets/Images/Husky/husky.jpg",
						  "./Assets/Images/Husky/husky_1.jpg",
						  "./Assets/Images/Husky/husky_2.jpg",
						  "./Assets/Images/Husky/husky_3.jpg",
						  "./Assets/Images/Husky/husky_4.jpg",
						  "./Assets/Images/Husky/husky_5.jpg"
						]);
		case "slider-golden":
			return ([
						  "./Assets/Images/Golden_retriver/goldern-ret.jpg",
						  "./Assets/Images/Golden_retriver/g_dog_1.jpg",
						  "./Assets/Images/Golden_retriver/g_dog_2.jpg",
						  "./Assets/Images/Golden_retriver/g_dog_3.jpg",
						  "./Assets/Images/Golden_retriver/g_dog_4.jpg",
						  "./Assets/Images/Golden_retriver/g_dog_5.jpg"
						]);
		case "slider-persian":
			return ([
						  "./Assets/Images/Persian_Cat/persian.jpg",
						  "./Assets/Images/Persian_Cat/P_cat_1.jpg",
						  "./Assets/Images/Persian_Cat/P_cat_2.jpg",
						  "./Assets/Images/Persian_Cat/P_cat_3.jpg",
						  "./Assets/Images/Persian_Cat/P_cat_4.jpg"
						]);
		case "slider-pomeranian":
			return ([
						  "./Assets/Images/Pomeranian/porme.jpg",
						  "./Assets/Images/Pomeranian/pom_1.jpg",
						  "./Assets/Images/Pomeranian/pom_2.jpg",
						  "./Assets/Images/Pomeranian/pom_3.jpg",
						  "./Assets/Images/Pomeranian/pom_4.jpg",
						  "./Assets/Images/Pomeranian/pom_5.jpg"
						]);	
		case "slider-pug":
			return ([
						  "./Assets/Images/Pug/pug.jpg",
						  "./Assets/Images/Pug/pug_1.jpg",
						  "./Assets/Images/Pug/pug_2.jpg",
						  "./Assets/Images/Pug/pug_3.jpg",
						  "./Assets/Images/Pug/pug_4.jpg",
						  "./Assets/Images/Pug/pug_5.jpg"
						]);	
		case "slider-ragdoll":
			return ([
						  "./Assets/Images/Ragdoll_Cat/ragdo.jpg",
						  "./Assets/Images/Ragdoll_Cat/R_cat_1.jpg",
						  "./Assets/Images/Ragdoll_Cat/R_cat_2.jpg",
						  "./Assets/Images/Ragdoll_Cat/R_cat_3.jpg",
						  "./Assets/Images/Ragdoll_Cat/R_cat_4.jpg",
						  "./Assets/Images/Ragdoll_Cat/R_cat_5.jpg"
						]);					
		default:
			return ["./Assets/Images/angora/angora.jpg"];
	}
}
